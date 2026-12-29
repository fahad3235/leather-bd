"use strict";
const c=require("../js/core.js");
let pass=0,fail=0;
const ok=(n,v)=>{v?pass++:fail++;console.log(v?"ok":"FAIL",n);};
const near=(a,b,e=1e-9)=>Math.abs(a-b)<=e;
const throws=(n,f)=>{try{f();ok(n,false);}catch{ok(n,true);}};

ok("8 facts",c.FACTS.length===8);
ok("facts bilingual+sourced",c.FACTS.every(f=>f.en.t&&f.bn.t&&f.en.b&&f.bn.b&&f.src));
ok("8 grades",c.GRADES.length===8);
ok("grades 6 grade + 2 tannage",c.GRADES.filter(g=>g.cat==="grade").length===6&&c.GRADES.filter(g=>g.cat==="tannage").length===2);
ok("grades bilingual",c.GRADES.every(g=>g.en.t&&g.bn.t&&g.en.b&&g.bn.b));
ok("6 care",c.CARE.length===6&&c.CARE.every(x=>x.en.t&&x.bn.t));
ok("8 quiz",c.QUIZ.length===8);
ok("quiz answers valid",c.QUIZ.every(q=>q.o.length===4&&q.a>=0&&q.a<4&&q.q.en&&q.q.bn));
ok("quiz perfect",c.quizScore(c.QUIZ.map(q=>q.a))===8);
ok("quiz zero",c.quizScore(c.QUIZ.map(q=>(q.a+1)%4))===0);
throws("quiz bad length",()=>c.quizScore([1,2]));

const a=c.areaPlan(10,30,20,20,20);
ok("area net 0.6 m2",near(a.netSqm,0.6));
ok("area gross 0.72 m2",near(a.grossSqm,0.72));
ok("area gross ~7.75 sqft",near(a.grossSqft,7.7500155,1e-6));
ok("area hides 1",a.hides===1);
ok("area hides ceil",c.areaPlan(100,30,20,20,20).hides===4);
ok("area zero waste",near(c.areaPlan(1,100,100,0,20).grossSqm,1));
throws("area pieces 0",()=>c.areaPlan(0,30,20,20,20));
throws("area pieces fractional",()=>c.areaPlan(1.5,30,20,20,20));
throws("area negative size",()=>c.areaPlan(10,-30,20,20,20));
throws("area waste >90",()=>c.areaPlan(10,30,20,91,20));
throws("area hide 0",()=>c.areaPlan(10,30,20,20,0));
throws("area NaN",()=>c.areaPlan(10,"x",20,20,20));

ok("oz->mm 8oz=3.175",near(c.thickness(8,"oz").mm,3.175));
ok("mm->oz 3.175=8",near(c.thickness(3.175,"mm").oz,8,1e-9));
ok("1oz ~0.397mm",near(c.thickness(1,"oz").mm,0.396875));
ok("thickness use belt band",c.thickness(8,"oz").use.includes("belts"));
throws("thickness 0",()=>c.thickness(0,"oz"));
throws("thickness bad unit",()=>c.thickness(8,"cm"));
throws("thickness huge mm",()=>c.thickness(30,"mm"));

const cost=c.costPlan(7,300,10);
ok("cost total 2100",cost.total===2100);
ok("cost per piece 210",cost.perPiece===210);
throws("cost negative price",()=>c.costPlan(7,-1,10));
throws("cost pieces 0",()=>c.costPlan(7,300,0));

const e=c.validateLog({date:"2026-12-20",kind:"buy",sqft:"5.5",note:"x"},"2026-12-29");
ok("log valid",e.sqft===5.5&&e.kind==="buy");
throws("log future",()=>c.validateLog({date:"2099-01-01",kind:"buy",sqft:1},"2026-12-29"));
throws("log bad date",()=>c.validateLog({date:"2026-02-30",kind:"buy",sqft:1},"2026-12-29"));
throws("log bad kind",()=>c.validateLog({date:"2026-12-20",kind:"eat",sqft:1},"2026-12-29"));
throws("log sqft 0",()=>c.validateLog({date:"2026-12-20",kind:"buy",sqft:0},"2026-12-29"));
ok("log note truncated",c.validateLog({date:"2026-12-20",kind:"buy",sqft:1,note:"x".repeat(200)},"2026-12-29").note.length===120);

const imp=c.parseImport(JSON.stringify({app:"leather-bd",entries:[e]}),"2026-12-29");
ok("import ok",imp.length===1&&imp[0].sqft===5.5);
throws("import wrong app",()=>c.parseImport(JSON.stringify({app:"roselle-bd",entries:[]}),"2026-12-29"));
throws("import not json",()=>c.parseImport("nope","2026-12-29"));
throws("import future entry",()=>c.parseImport(JSON.stringify({app:"leather-bd",entries:[{date:"2099-01-01",kind:"buy",sqft:1}]}),"2026-12-29"));

ok("bnDigits",c.bnDigits("2026")==="২০২৬");
ok("fmt bn",c.fmt(1234.5,"bn",1)==="১,২৩৪.৫");
ok("fmt en",c.fmt(1234.5,"en",1)==="1,234.5");

console.log(`\n${pass}/${pass+fail} unit tests passed`);
process.exit(fail?1:0);
