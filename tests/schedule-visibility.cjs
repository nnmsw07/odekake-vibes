#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8');
let now=Date.parse('2026-12-20T14:59:00Z'); // Dec 20 at 23:59 JST
class Clock extends Date {
  constructor(...args){super(...(args.length?args:[now]));}
  static now(){return now;}
}
const items=[
  {title:'past',title_en:'past',start_date:'2026-12-20',end_date:'2026-12-20'},
  {title:'today',title_en:'today',start_date:'2026-12-21',end_date:'2026-12-21'},
  {title:'sparse',title_en:'sparse',start_date:'2026-12-01',end_date:'2027-01-15',availability:'specific_dates',specific_dates:['2026-12-20','2027-01-15']},
  {title:'noMore',title_en:'noMore',start_date:'2026-12-01',end_date:'2027-01-15',availability:'specific_dates',specific_dates:['2026-12-20']},
  {title:'range',title_en:'range',start_date:'2026-12-01',end_date:'2027-01-15',availability:'scheduled_range'}
].map(x=>({...x,venue_spot_id:'s',event_type:'experience'}));
const perf=items.slice(0,2).map(x=>({...x,genre:'classical'}));
function makeContext(){
 const nodes=new Map(),handlers={},intervals=[];
 const element=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',textContent:'',value:'',hidden:false,addEventListener:(name,fn)=>{handlers[id+name]=fn}});return nodes.get(id)};
 const context={Date:Clock,URLSearchParams,location:{search:''},document:{getElementById:element,querySelectorAll:()=>[],addEventListener:(name,fn)=>{handlers[name]=fn},hidden:false},window:{ODEKAKE_SEED:{spots:[{spot_id:'s',name:'Venue',city:'Tokyo',prefecture:'東京都'}]},KIBUN_EVENTS:{events:items},KIBUN_PERFORMANCES:{performances:perf},setInterval(fn){intervals.push(fn)}}};
 return {context,element,handlers,intervals};
}
for(const file of ['whats-on/app.js','en/whats-on/app.js']){
 now=Date.parse('2026-12-20T14:59:00Z');
 const {context,element,intervals}=makeContext();
 const source=read(file).replace(/\}\)\(\);\s*$/,"globalThis.filterForTest=(value)=>{when=value;render()};})();");
 vm.runInNewContext(source,context);
 assert.match(element('whatsOnGrid').innerHTML,/>past</);
 now=Date.parse('2026-12-20T15:01:00Z'); // Tokyo changes day while browser UTC stays Dec 20
 intervals[0]();
 const html=element('whatsOnGrid').innerHTML;
 assert.doesNotMatch(html,/>past<|>noMore</);assert.match(html,/>today</);assert.match(html,/>sparse</);
 assert.match(html,/次回日程を確認|Check next date/);
 context.filterForTest('7');
 assert.doesNotMatch(element('whatsOnGrid').innerHTML,/>sparse</);
 context.filterForTest('today');
 assert.match(element('whatsOnGrid').innerHTML,/>today</);
 assert.doesNotMatch(element('whatsOnGrid').innerHTML,/>range<|>sparse</);
}
for(const file of ['performances/app.js','en/performances/app.js']){
 now=Date.parse('2026-12-20T14:59:00Z');
 const {context,element,handlers}=makeContext();
 vm.runInNewContext(read(file),context);
 assert.match(element('performanceGrid').innerHTML,/>past</);
 now=Date.parse('2026-12-20T15:01:00Z');
 handlers.visibilitychange();
 assert.doesNotMatch(element('performanceGrid').innerHTML,/>past</);
 assert.match(element('performanceGrid').innerHTML,/>today</);
}
for(const file of ['app.js','en/app.js']){
 const source=read(file),i=source.indexOf('function localIsoDate()'),j=source.indexOf('function performanceDateLabel',i);
 const a=source.indexOf('function hasUpcomingEvent('),b=source.indexOf('function upcomingEventsForSpot',a);
 const context={Date:Clock};vm.runInNewContext(source.slice(i,j)+source.slice(a,b),context);
 now=Date.parse('2026-12-20T15:01:00Z');
 assert.equal(context.localIsoDate(),'2026-12-21');
 assert.equal(context.hasUpcomingEvent(items[3],context.localIsoDate()),false);
 assert.equal(context.hasUpcomingEvent(items[2],context.localIsoDate()),true);
}
const plan=read('plans/index.html');
const season={dataset:{aud:'friends partner',availableFrom:'2026-05-15',availableUntil:'2026-09-30'}};
const closure={dataset:{aud:'friends',unavailableFrom:'2026-10-01',unavailableUntil:'2027-04-22'}};
const regular={dataset:{aud:'friends'}};
const filters=['all','friends','family'].map(filter=>({dataset:{filter},classList:{toggle(){}},addEventListener(_n,fn){this.click=fn}}));
const script=[...plan.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].find(m=>m[1].includes('const filters=[...document.querySelectorAll')).at(1);
now=Date.parse('2026-12-20T15:01:00Z');
const context={Date:Clock,document:{querySelectorAll:q=>q==='[data-filter]'?filters:[season,closure,regular],addEventListener(){}}};
vm.runInNewContext(script,context);
assert.equal(season.hidden,true);assert.equal(closure.hidden,true);assert.equal(regular.hidden,false);
filters[1].click();assert.equal(season.hidden,true);assert.equal(closure.hidden,true);assert.equal(regular.hidden,false);
filters[0].click();assert.equal(season.hidden,true);assert.equal(closure.hidden,true);
now=Date.parse('2026-09-29T15:01:00Z');filters[0].click();assert.equal(season.hidden,false);
now=Date.parse('2026-09-30T15:01:00Z');filters[0].click();assert.equal(season.hidden,true);
const {withinFeatureWindow}=require('../featured.js');
const spot={availability_constraints:{available_ranges:[{from:'2026-05-15',until:'2026-09-30'}]}};
assert.equal(withinFeatureWindow(spot,'2026-09-30T14:59:00Z'),true);
assert.equal(withinFeatureWindow(spot,'2026-09-30T15:01:00Z'),false);
console.log('Schedule visibility PASS: JST midnight, reopened tabs, specific dates, 7-day filter, season and audience filters');

// Real catalog: season-limited search, detail and directory must share the same rules.
const {availabilityConstraintReason,hardFilterReason,recommend}=require('../recommender.js');
const seed=JSON.parse(read('seed.json')),catalogSpot=id=>seed.spots.find(s=>s.spot_id===id);
const winter='2026-12-26T00:00:00+09:00';
const summer='2026-08-01T12:00:00+09:00';
for(const id of ['spot_442','spot_443','spot_447','spot_449','spot_183','spot_185']){
 const s=catalogSpot(id),av=s.availability_constraints;
 assert.ok(availabilityConstraintReason(av,{currentDate:winter}),id);
 assert.equal(availabilityConstraintReason(av,{currentDate:summer}),null,id);
 assert.ok(hardFilterReason(s,{currentDate:winter,allowOvernight:true,includeBrowseOnly:true}),id);
}
assert.ok(availabilityConstraintReason(catalogSpot('spot_286').availability_constraints,{currentDate:winter}));
assert.equal(availabilityConstraintReason(catalogSpot('spot_193').availability_constraints,{currentDate:winter}),null);
assert.equal(availabilityConstraintReason(catalogSpot('spot_443').availability_constraints,{currentDate:'2026-09-13T14:59:59Z'}),null);
assert.ok(availabilityConstraintReason(catalogSpot('spot_443').availability_constraints,{currentDate:'2026-09-13T15:00:00Z'}));
for(const file of ['app.js','en/app.js']){
 const source=read(file),start=source.indexOf('function spotAvailable('),end=source.indexOf('\nfunction ',start+10);
 const context={Date:Clock,availabilityConstraintReason,recommender:{availabilityConstraintReason}};
 vm.runInNewContext(source.slice(start,end),context);
 assert.equal(context.spotAvailable(catalogSpot('spot_443'),winter),false);
 assert.equal(context.spotAvailable(catalogSpot('spot_443'),summer),true);
 assert.equal(context.spotAvailable(catalogSpot('spot_002'),winter),true);
 const browse=source.slice(source.indexOf('function renderBrowseGrid('),source.indexOf('function openBrowse(',source.indexOf('function renderBrowseGrid(')));
 assert.match(browse,/filter\(s=>spotAvailable\(s\)/);
}
const window={OdekakeRecommender:{availabilityConstraintReason},setInterval(){}};
const row=s=>({dataset:{availability:JSON.stringify(s.availability_constraints||{})},hidden:false});
const rows=[row(catalogSpot('spot_443')),row(catalogSpot('spot_447')),row(catalogSpot('spot_002'))];
const warning=row(catalogSpot('spot_443')),toggle={checked:false,addEventListener(_n,fn){this.change=fn}},count={};
const document={querySelectorAll:()=>[warning],getElementById:id=>({spotDirectoryList:{querySelectorAll:()=>rows},includeUnavailable:toggle,directoryActiveCount:count}[id]),addEventListener(){}};
now=Date.parse(winter);vm.runInNewContext(read('spot-directory-availability.js'),{window,document,Date:Clock});
assert.deepEqual(rows.map(r=>r.hidden),[true,true,false]);assert.equal(warning.hidden,false);assert.equal(count.textContent,'1スポット');
toggle.checked=true;toggle.change();assert.deepEqual(rows.map(r=>r.hidden),[false,false,false]);
for(const path of ['spots-index.html','spots/index.html','en/spots/index.html']){
 const html=read(path);assert.match(html,/id="includeUnavailable"/);assert.match(html,/data-availability=.*?2026-07-17/);
 assert.match(html,/spot-directory-availability\.js/);
}
console.log('Seasonal spots PASS: 6 real seasonal records, JST close boundary, temporary closure, JA/EN browse, archival toggle and warning');
