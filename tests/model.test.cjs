const test=require("node:test"),assert=require("node:assert/strict");
const {view,answer,csv}=require("../model.js");
test("earlier example excludes late arrival",()=>{assert.equal(view(0,"Nurse").rows.length,2);assert.ok(view(0,"Nurse").rows.every(r=>r.visible<="09:00"));assert.doesNotMatch(answer(0),/09:10/);});
test("later review exposes prior observation distinctly",()=>{const row=view(1,"Physician").rows.at(-1);assert.equal(row.observed,"08:30");assert.equal(row.visible,"09:10");assert.equal(row.status,"Newly visible");});
test("perspective changes emphasis, never rows",()=>{const ref=view(1,"Nurse").rows;for(const p of ["Physician","Laboratory","Researcher"])assert.deepEqual(view(1,p).rows,ref);});
test("rewind builds prefix again",()=>{view(1,"Nurse");assert.equal(view(0,"Nurse").rows.length,2);});
test("reject unknown example choices",()=>{assert.throws(()=>view(2,"Nurse"));assert.throws(()=>view(0,"constructor"));assert.throws(()=>answer(2));});
test("export only local example strings",()=>{assert.equal(csv(["Prepared explanation opened"]), 'event\r\n"Prepared explanation opened"\r\n');for(const x of ["=1+1","-1","+1","@sum"," a","a,b","a\nB"])assert.throws(()=>csv([x]));});
test("caller cannot mutate fixtures",()=>{const r=view(1,"Nurse");r.rows[0].value="bad";assert.equal(view(1,"Nurse").rows[0].value,"72 bpm");});
