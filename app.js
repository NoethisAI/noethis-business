"use strict";
const el=id=>document.getElementById(id);
const role=el("perspective"), clock=el("clock");
let events=[], answered=false;
const record=event=>{events.push(event); if(events.length>40)events.shift()};
function text(tag,value,cls){
  const node=document.createElement(tag);node.textContent=value;if(cls)node.className=cls;return node;
}
function render(){
  const at=Number(clock.value), model=Example.view(at,role.value);
  el("prompt").textContent=model.heading;
  el("focus").textContent=model.focus;
  el("asof").textContent=model.clock;
  el("records").replaceChildren(...model.rows.map(row=>{
    const tr=document.createElement("tr");
    for(const value of [row.name,row.value,row.observed,row.visible,row.status])tr.append(text("td",value,value==="Newly visible"?"new":""));
    return tr;
  }));
  el("answer").replaceChildren(...(answered?[text("p",Example.answer(at),"answer")]:[]));
  el("activity").replaceChildren(...events.map(x=>text("li",x)));
}
role.addEventListener("change",()=>{answered=false;record("Perspective: "+role.value);render()});
clock.addEventListener("change",()=>{answered=false;record("Review time: "+Example.view(Number(clock.value),role.value).clock);render()});
el("question").addEventListener("click",()=>{answered=true;record("Prepared explanation opened");render()});
el("reset").addEventListener("click",()=>{role.value="Nurse";clock.value="0";events=[];answered=false;render()});
el("export").addEventListener("click",()=>{
  const url=URL.createObjectURL(new Blob([Example.csv(events)],{type:"text/csv"}));
  const a=document.createElement("a");a.href=url;a.download="fictional-activity.csv";
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
render();
