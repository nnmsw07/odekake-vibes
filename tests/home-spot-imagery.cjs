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

 // Approved images must remain consistent on magazine pages and never call Places.
 const magazine=fs.readFileSync('magazine/magazine-media.js','utf8');
 const magazineMap=JSON.parse(magazine.match(/const APPROVED_SPOT_ILLUSTRATIONS=Object\.freeze\((\{[\s\S]*?\})\);/)[1]);
 assert.deepEqual(magazineMap,JSON.parse(JSON.stringify(context.map)));
 function fakeImg(id,provider='',src='/images/ai/culture-interior.jpg'){
   const labels=[];
   const host={style:{},querySelector:sel=>labels.find(l=>'.'+l.className===sel)||null,appendChild:el=>labels.push(el)};
   return {dataset:{heroSpot:id,heroClean:'1',photoProvider:provider},alt:'',src,parentElement:host,getAttribute(n){return n==='src'?this.src:null},labels};
 }
 const magazineImages=[...ids.map(id=>fakeImg(id)),fakeImg('spot_318','owned','/official.webp'),fakeImg('unknown'),fakeImg('spot_253')];
 let magazineRequests=0;
 const doc={querySelectorAll:q=>q==='img[data-hero-spot]'?magazineImages:[],head:{appendChild(){}},createElement:()=>({setAttribute(){}}),querySelector:()=>null};
 vm.runInNewContext(magazine,{window:{KIBUN_CONFIG:{placePhotoApiUrl:'https://example.test/photo'},getComputedStyle:()=>({position:'relative'})},document:doc,location:{href:'https://example.test/'},fetch:()=>{magazineRequests++;throw Error('Unexpected Places request')}});
 for(const img of magazineImages.slice(0,ids.length)){
   assert.equal(img.src,magazineMap[img.dataset.heroSpot]);
   assert.equal(img.dataset.heroState,'fallback');
   assert.ok(img.labels.some(l=>l.textContent==='イメージ画像'));
 }
 assert.equal(magazineImages[7].src,'/official.webp');
 assert.ok(!magazineImages[7].dataset.approvedIllustration);
 assert.equal(magazineImages[8].dataset.heroState,'fallback');
 magazineImages[9].onerror();
 assert.equal(magazineImages[9].src,'/images/ai/culture-interior.jpg');
 assert.equal(magazineRequests,0);
 for(const [path,expected] of [['magazine/make-something/index.html',4],['magazine/japanese-culture-experience/index.html',6]]){
   const html=fs.readFileSync(path,'utf8');
   const tags=(html.match(/<img\b[^>]*data-approved-illustration="1"[^>]*>/g)||[]);
   assert.equal(tags.length,expected,path);
   for(const tag of tags){
     const id=tag.match(/data-hero-spot="([^"]+)"/)[1];
     assert.ok(tag.includes('src="'+magazineMap[id]+'"')&&tag.includes('data-hero-state="fallback"'),tag);
   }
 }
 console.log('Magazine imagery: same 7 assets, 10 visible static tags, labels, no Google calls, licensed photos and fallback preserved');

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
