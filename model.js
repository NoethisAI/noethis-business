(function(root){
  "use strict";
  const records=Object.freeze([
    Object.freeze({name:"Pulse",value:"72 bpm",observed:"08:45",visible:"08:45",at:0}),
    Object.freeze({name:"Temperature",value:"36.7 °C",observed:"08:55",visible:"08:55",at:0}),
    Object.freeze({name:"Pulse",value:"76 bpm",observed:"08:30",visible:"09:10",at:1})
  ]);
  const roles=Object.freeze({
    Nurse:["Newly visible readings","Notice which fictional readings first became available during the review."],
    Physician:["Observation chronology","Compare time of observation with arrival; a late reading is not necessarily the latest observation."],
    Laboratory:["Measurement review","Inspect the recorded units and first-visible timestamps."],
    Researcher:["Example provenance","These values are invented; the selected time determines which rows are shown."]
  });
  function view(at,role){
    if(at!==0&&at!==1)throw Error("Unknown example time");
    if(!Object.hasOwn(roles,role))throw Error("Unknown perspective");
    const [heading,focus]=roles[role];
    return {heading,focus,clock:at===0?"09:00":"09:15",rows:records.filter(r=>r.at<=at).map(r=>({...r,status:r.at===1?"Newly visible":"Previously visible"}))};
  }
  function answer(at){
    if(at===0)return "At 09:00, only the two readings first visible before that point are shown. A later arrival is not yet part of this review.";
    if(at===1)return "The example pulse observed at 08:30 first became visible at 09:10. At 09:15 it joins the history; it did not occur later than the 08:45 reading.";
    throw Error("Unknown example time");
  }
  function csv(events){
    if(!Array.isArray(events)||!events.every(x=>typeof x==="string"&&/^[A-Za-z0-9][A-Za-z0-9 :–-]{0,99}$/.test(x)))throw Error("Invalid example activity");
    return "event\r\n"+events.map(x=>'"'+x+'"').join("\r\n")+"\r\n";
  }
  const api=Object.freeze({view,answer,csv});
  if(typeof module==="object"&&module.exports)module.exports=api;else root.Example=api;
})(globalThis);
