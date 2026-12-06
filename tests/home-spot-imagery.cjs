#!/usr/bin/env node
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('app.js','utf8');
const start=source.indexOf('const homeSpotVariants='),end=source.indexOf('function googleAuthorHtml',start);
assert.ok(start>=0&&end>start);
let mode='kibun_image',requests=0;
const context={window:{KibunMedia:{displayMode:()=>mode,shouldUsePlacePhoto:()=>true,auditMode:false,resolvePlacePhoto:()=>{requests++;return Promise.resolve(null)}},KibunImages:{initialAssetForSpot:()=>''}},escapeHtml:String,imageBadge:()=>'<span>イメージ</span>',imageCredit:()=>'',vibeEmoji:()=>'',findSpot:id=>({spot_id:id})};
vm.createContext(context);vm.runInContext(source.slice(start,end)+';globalThis.render=imageBlock;globalThis.map=APPROVED_SPOT_ILLUSTRATIONS;',context);
const ids=['spot_319','spot_320','spot_318','spot_255','spot_253','spot_249','spot_250'];
const variants=['trend','editorialstory','experiencefeature','dialog','card','browse','plan'];
assert.equal(new Set(ids.map(id=>context.map[id])).size,ids.length);
for(const id of ids){
  assert.ok(context.map[id].startsWith('/assets/'));
  assert.ok(fs.existsSync(context.map[id].slice(1)),context.map[id]);
  for(const variant of variants){
    const h=context.render({spot_id:id,name:id,hero_image:{url:'images/ai/culture-interior.jpg',type:'ai'}},variant);
    assert.ok(h.includes(context.map[id])&&h.includes('data-approved-illustration="1"')&&h.includes('イメージ'));
    assert.ok(!h.includes('image-fallback'));
  }
}
for(const id of ['unknown1','unknown2']){
  const h=context.render({spot_id:id,name:id,hero_image:{url:'images/ai/culture-interior.jpg',type:'ai'}},'trend');
  assert.ok(h.includes('images/ai/culture-interior.jpg'));assert.ok(!h.includes('image-fallback'));
  assert.ok(!h.includes('data-approved-illustration'));
}
for(const variant of variants){
  const photo=context.render({spot_id:'spot_319',name:'test',hero_image:{url:'verified.jpg',type:'photo'}},variant);
  assert.ok(photo.includes('verified.jpg')&&!photo.includes('data-approved-illustration'));
}
mode='static';
const pinned=context.render({spot_id:'spot_319',name:'test',hero_image:{url:'approved-static.webp',type:'ai'}},'dialog');
assert.ok(pinned.includes('approved-static.webp')&&!pinned.includes('data-approved-illustration'));
mode='detail_google';
const detail=context.render({spot_id:'spot_319',name:'test',hero_image:{url:'legacy.jpg',type:'ai'}},'dialog');
assert.ok(detail.includes(context.map.spot_319)&&detail.includes('data-approved-illustration'));
const enhanceStart=source.indexOf('async function enhanceOnePlacePhoto('),enhanceEnd=source.indexOf('function enhancePlacePhotos(',enhanceStart);
assert.ok(enhanceStart>=0&&enhanceEnd>enhanceStart);
vm.runInContext(source.slice(enhanceStart,enhanceEnd)+';globalThis.enhance=enhanceOnePlacePhoto;',context);
(async()=>{
  for(const homeSpot of ['1',undefined]){
    await context.enhance({dataset:{mediaSpot:'spot_319',approvedIllustration:'1',homeSpot}},{});
  }
  assert.equal(requests,0,'Approved illustrations must not request Google Photos in public mode');
  context.window.KibunMedia.auditMode=true;
  await context.enhance({dataset:{mediaSpot:'spot_319',approvedIllustration:'1'}},{});
  assert.equal(requests,1,'Audit mode may request a photo');
  console.log('Spot imagery: 7 unique local assets across 7 variants; static and verified photos preserved; public Google requests blocked for approved images; audit preserved');
})().catch(error=>{console.error(error);process.exitCode=1});
