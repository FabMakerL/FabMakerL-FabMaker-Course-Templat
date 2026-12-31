/* FabMaker weekly workbench; local, unofficial drafts only. */
(function () {
  "use strict";
  const FIELDS = ["title","goal","process","evidence","next","ai"];
  const STATUS = {todo:"待开始",doing:"进行中",ready:"已准备提交"};
  const empty = () => ({status:"todo",title:"",goal:"",process:"",evidence:"",next:"",ai:""});
  function normalize(raw) {
    const value = empty();
    if (!raw || typeof raw !== "object") return value;
    if (Object.hasOwn(STATUS,raw.status)) value.status=raw.status;
    for (const key of FIELDS) if (typeof raw[key]==="string") value[key]=raw[key];
    return value;
  }
  function needsEvidence(record) {
    return ["title","goal","process","evidence","next","ai"].filter(key=>!record[key].trim());
  }
  function buildMarkdown(task,record) {
    const sections=[["目标与验收标准","goal"],["制作过程与参数","process"],["结果与证据","evidence"],["问题与下一步","next"],["AI / 外部资源与验证","ai"]];
    return ["# "+task.week+" · "+(record.title.trim()||task.title),"","- 课程任务："+task.title,"- 建议交付："+task.output,"- 对应交付："+task.deliverable,"- 自评状态："+STATUS[record.status],"","（个人草稿；导师审核状态未确认。）","",...sections.flatMap(([label,key])=>["## "+label,"",record[key].trim()||"待补充",""])].join("\n");
  }
  if (typeof module==="object" && module.exports) { module.exports={normalize,needsEvidence,buildMarkdown}; return; }
  const all = window.FABMAKER_DATA.modules;
  const key = "fabmaker-workbench-v1:"+location.pathname.replace(/[^/]*$/,"");
  const $ = id=>document.getElementById("wb-"+id);
  const records=Object.create(null);
  let current=all[0],storageOK=true;
  const feedback=msg=>{$("feedback").textContent=msg;};
  try {const saved=JSON.parse(localStorage.getItem(key)||"{}");for(const t of all) records[t.week]=normalize(saved?.[t.week]);}
  catch {storageOK=false;for(const t of all) records[t.week]=empty();}
  function read() {
    const record=normalize({status:$("status").value,...Object.fromEntries(FIELDS.map(f=>[f,$(f).value]))});
    if(record.status==="ready"&&needsEvidence(record).length) {
      record.status="doing";$("status").value="doing";
      feedback("还有制作记录字段未填写，已保留为进行中。");
    }
    records[current.week]=record;return record;
  }
  function persist() {
    try { localStorage.setItem(key,JSON.stringify(records));storageOK=true;return true;}
    catch {storageOK=false;return false;}
  }
  function redrawWeeks() {
    const list=$("weeks");list.replaceChildren();
    let ready=0;
    for(const task of all){
      const record=records[task.week];if(record.status==="ready")ready++;
      const button=document.createElement("button");button.type="button";button.className="wb-week";
      button.setAttribute("aria-current",String(task.week===current.week));
      const code=document.createElement("code");code.textContent=task.week;
      const label=document.createElement("span");label.textContent=task.title;
      const mark=document.createElement("span");mark.className="wb-mark";mark.textContent=STATUS[record.status];
      button.append(code,label,mark);
      button.addEventListener("click",()=>{read();const saved=persist();current=task;load();feedback(saved?"":"本地保存不可用，请导出草稿。");});
      list.append(button);
    }
    $("meter").value=ready;$("meter").max=all.length;$("progress").textContent="已准备提交 "+ready+" / "+all.length+" 周（自评）";
  }
  function load(){
    const panel=$("task");panel.replaceChildren();
    const title=document.createElement("h2");title.textContent=current.week+" · "+current.title;panel.append(title);
    const dl=document.createElement("dl");
    for(const [label,value] of [["学习重点",current.focus],["本周产出",current.output],["交付对应",current.deliverable]]){
      const dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent=label;dd.textContent=value;dl.append(dt,dd);
    }
    panel.append(dl);
    const record=records[current.week];$("status").value=record.status;for(const f of FIELDS)$(f).value=record[f];
    redrawWeeks();
  }
  function download(name,text,type){
    const blob=new Blob([text],{type});const url=URL.createObjectURL(blob);const a=document.createElement("a");
    a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  $("form").addEventListener("submit",event=>{event.preventDefault();const wanted=$("status").value;const r=read();const saved=persist();redrawWeeks();feedback(!saved?"保存失败，请导出草稿。":wanted==="ready"&&r.status!=="ready"?"部分字段未填写，已保存为进行中。":"已保存到当前浏览器。");});
  $("form").addEventListener("change",()=>{read();if(!persist())feedback("本地保存不可用，请导出草稿。");redrawWeeks();});
  $("download").addEventListener("click",()=>{const r=read();persist();redrawWeeks();download(current.week.toLowerCase()+"-record.md",buildMarkdown(current,r),"text/markdown;charset=utf-8");feedback("Markdown 文件已生成，请检查内容后提交。");});
  $("backup").addEventListener("click",()=>{read();persist();redrawWeeks();download("fabmaker-drafts.json",JSON.stringify(records,null,2),"application/json");feedback("备份文件已生成，可能包含个人记录，请妥善保管。");});
  // Save when leaving the page, including a field still being edited.
  window.addEventListener("pagehide",()=>{read();persist();});
  load();if(!storageOK)feedback("先前草稿读取失败或浏览器存储不可用，请导出记录。");
})();
