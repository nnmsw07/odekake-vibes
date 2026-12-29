#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const R=require('../recommender.js'),P=require('../plans.js'),seed=require('../seed.json');
const read=p=>fs.readFileSync(p,'utf8');
const winter='2026-12-29T12:00:00+09:00',spring='2027-04-01T12:00:00+09:00',summer='2027-07-01T12:00:00+09:00',autumn='2027-11-01T12:00:00+09:00';
const profile=(date,weather='any')=>R.comfortProfile({currentDate:date,weather});
assert.deepEqual(profile(winter),{mode:'cold',image:'winter'});
assert.deepEqual(profile(spring),{mode:'mild',image:'spring'});
assert.deepEqual(profile(summer),{mode:'hot',image:'summer'});
assert.deepEqual(profile(autumn),{mode:'mild',image:'autumn'});
assert.deepEqual(profile(winter,'hot'),{mode:'hot',image:'summer'});
assert.deepEqual(profile(summer,'cold'),{mode:'cold',image:'winter'});
assert.deepEqual(profile(spring,'rain'),{mode:'rain',image:'winter'});
assert.equal(profile('2027-02-28T14:59:59Z').image,'winter');
assert.equal(profile('2027-02-28T15:00:00Z').image,'spring');
const spot=(id,v,e)=>({spot_id:id,vibes_seed:v,experience_seed:e});
const outdoor=spot('outdoor',{nature:100,scenic:95,relax:40,extraordinary:25,cool:20},{outdoor:100,greenery:100,indoor:0,heat_resilience:20,rain_resilience:5,quietness:40,parent_rest:30,walking_load:70,planning_friction:20});
const indoor=spot('indoor',{nature:5,scenic:0,relax:10,extraordinary:90,cool:100},{indoor:100,rain_resilience:100,heat_resilience:100,outdoor:0,greenery:0,hands_on:95,creative_sensory:100,quietness:10,parent_rest:20,walking_load:80,planning_friction:70});
const cafe=spot('cafe',{nature:5,relax:100,extraordinary:20,cool:85},{indoor:90,rain_resilience:90,heat_resilience:90,outdoor:0,greenery:5,quietness:95,parent_rest:100,walking_load:5,planning_friction:5});
const score=(s,key,date=winter,weather='any')=>R.vibeScore(s,key,{currentDate:date,weather});
assert.ok(score(indoor,'comfortable')>score(outdoor,'comfortable'));
assert.ok(score(outdoor,'comfortable',spring)>score(indoor,'comfortable',spring));
assert.ok(score(indoor,'comfortable',summer)>score(outdoor,'comfortable',summer));
assert.ok(score(indoor,'comfortable',spring,'rain')>score(outdoor,'comfortable',spring,'rain'));
assert.ok(score(indoor,'extraordinary')>score(cafe,'extraordinary'));
assert.ok(score(cafe,'relax')>score(indoor,'relax'));
assert.equal(score(outdoor,'nature'),100);
assert.equal(R.vibeMatchScore(outdoor,['comfortable','nature'],{currentDate:spring}), (score(outdoor,'comfortable',spring)+70)/1.7);
assert.ok(R.vibeScore(cafe,'relax',{maxTravelMinutes:60,travelMinutesBySpot:{cafe:5}})>R.vibeScore(cafe,'relax',{maxTravelMinutes:60,travelMinutesBySpot:{cafe:60}}));

const family={audience:'family',childAgeMonths:19,availableMinutes:180,allowOvernight:false,weather:'any',currentDate:winter};
const results=['comfortable','extraordinary','relax'].map(mood=>R.recommend(seed,{...family,selectedVibes:[mood]}));
assert.equal(new Set(results.map(r=>r.recommendations[0].spot_id)).size,3,'Best matches should express different moods in the real catalog');
for(const r of results){
 assert.equal(r.recommendations.length,10);
 assert.ok(r.recommendations.slice(0,3).every(x=>x.scores.vibe>=75),'Strong mood must carry through primary/adventure/easy');
 assert.ok(r.recommendations.every(x=>!R.availabilityConstraintReason(seed.spots.find(s=>s.spot_id===x.spot_id).availability_constraints,family)));
 const plans=P.buildPlans(seed,r,r.input,{displayMinutes:180});assert.ok(plans.length>=3);
 if(r.input.selectedVibes[0]==='comfortable')for(const plan of plans)for(const id of plan.spot_ids.filter(x=>x!==plan.primary_spot_id)){
   assert.ok(R.vibeScore(seed.spots.find(s=>s.spot_id===id),'comfortable',r.input)>=55);
 }
}
const springResult=R.recommend(seed,{...family,currentDate:spring,selectedVibes:['comfortable']});
assert.notEqual(springResult.recommendations[0].spot_id,results[0].recommendations[0].spot_id);
const combined=R.recommend(seed,{...family,selectedVibes:['comfortable','nature']});
assert.equal(combined.input.selectedVibes.length,2);
assert.throws(()=>R.recommend(seed,{...family,selectedVibes:['unrecognized']}),/未知/);

// Both language UIs use the same seasonal profile, and images are real local WebPs.
const date=new Date(winter);
class Clock extends Date{constructor(...args){super(...(args.length?args:[date]));}static now(){return date.getTime();}}
for(const [file,ja] of [['app.js',true],['en/app.js',false]]){
 const source=read(file),start=source.indexOf('function moodPresentation('),end=source.indexOf('\n}',start)+2;
 let weather='any';const context={Date:Clock,$:()=>({get value(){return weather}}),window:{OdekakeRecommender:{...R,comfortProfile:ctx=>R.comfortProfile({...ctx,currentDate:date})}},recommender:{...R,comfortProfile:ctx=>R.comfortProfile({...ctx,currentDate:date})},VIBE_UI:{extraordinary:['','','special'],relax:['','','slow']},VIBES:{extraordinary:{desc:'special'},relax:{desc:'slow'}},MOOD_PHOTOS:{extraordinary:'assets/mood-v20261229/extraordinary.webp',relax:'assets/mood-v20261229/relax.webp'}};
 vm.runInNewContext(source.slice(start,end),context);
 assert.match(context.moodPresentation('comfortable').photo,/comfortable-winter\.webp$/);
 weather='hot';assert.match(context.moodPresentation('comfortable').photo,/comfortable-summer\.webp$/);
 weather='rain';assert.match(context.moodPresentation('comfortable').photo,/comfortable-winter\.webp$/);
 for(const key of ['comfortable','relax','extraordinary'])assert.ok(fs.existsSync(context.moodPresentation(key).photo.replace(/^\//,'')));
 assert.match(source,/effective(?:Vibes)?=\[\.\.\.new Set\(selectedVibes\)\]/);
 assert.doesNotMatch(source,/v==='comfortable'\?/);
 assert.match(source,/weatherSelect.*addEventListener\('change',renderVibes\)|weatherControl\?\.addEventListener\('change',renderVibes\)/);
}
for(const name of ['comfortable-spring','comfortable-summer','comfortable-autumn','comfortable-winter','extraordinary','relax']){
 const buffer=fs.readFileSync('assets/mood-v20261229/'+name+'.webp');
 assert.equal(buffer.toString('ascii',0,4),'RIFF');assert.equal(buffer.toString('ascii',8,12),'WEBP');
}
for(const file of ['index.html','en/index.html']){
 assert.match(read(file),/<select id="weatherSelect"><option value="any" selected>/);
 assert.match(read(file),/recommender\.js\?v=2026122901/);
}
console.log('Mood refresh PASS: distinct score dimensions, JST seasonal imagery, weather overrides, combined activities, real-catalog rankings and plans, JA/EN parity');
