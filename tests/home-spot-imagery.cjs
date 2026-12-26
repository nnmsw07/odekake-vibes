#!/usr/bin/env node
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('app.js','utf8');
const start=source.indexOf('const homeSpotVariants='),end=source.indexOf('function googleAuthorHtml',start);
assert.ok(start>=0&&end>start);
let mode='kibun_image',requests=0;
const context={window:{KibunMedia:{displayMode:()=>mode,shouldUsePlacePhoto:()=>true,auditMode:false,resolvePlacePhoto:()=>{requests++;return Promise.resolve(null)}},KibunImages:{initialAssetForSpot:()=>''}},escapeHtml:String,imageBadge:()=>'<span>イメージ</span>',imageCredit:()=>'',vibeEmoji:()=>'',findSpot:id=>({spot_id:id})};
vm.createContext(context);vm.runInContext(source.slice(start,end)+';globalThis.render=imageBlock;globalThis.map=APPROVED_SPOT_ILLUSTRATIONS;',context);
const ids=Object.keys(context.map);
assert.ok(ids.length>=97);
const kidsIds="007 008 013 032 022 028 030 036 035 166 321 130 040 492 167 298 201 202 206 210 292 293 294 295 490 285 299 322 001 100 323 083 073 099 055 409".split(" ").map(id=>"spot_"+id);
for(const id of kidsIds)assert.ok(context.map[id],id);
const artIds="066 117 079 168 027 136 174 151 439 440 446 251 386 383 424 430".split(" ").map(id=>"spot_"+id);
for(const id of artIds)assert.ok(context.map[id],id);
for(const id of ['spot_243','spot_244','spot_245','spot_480','spot_482','spot_483','spot_486','spot_487','spot_489','spot_416','spot_050','spot_053','spot_152','spot_153','spot_436','spot_304','spot_254','spot_368','spot_372','spot_375'])assert.ok(context.map[id],id);
for(const id of ['spot_247','spot_248','spot_246','spot_252','spot_370','spot_019','spot_479','spot_485','spot_484','spot_488','spot_242','spot_101','spot_481','spot_256'])assert.ok(context.map[id],id);
const variants=['trend','editorialstory','experiencefeature','dialog','card','browse','plan'];
assert.equal(new Set(ids.map(id=>context.map[id])).size,ids.length);
for(const id of ids){
  assert.ok(context.map[id].startsWith('/assets/'));
  assert.ok(fs.existsSync(context.map[id].slice(1)),context.map[id]);
  for(const variant of variants){
    const h=context.render({spot_id:id,name:id,hero_image:{url:'images/ai/culture-interior.jpg',type:'ai'}},variant);
    assert.ok(h.includes(context.map[id])&&h.includes('data-approved-illustration="1"')&&h.includes('AIイメージ')&&h.includes('実在施設・公演の写真ではありません'));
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
 const magazineImages=[...ids.map(id=>fakeImg(id)),fakeImg('spot_318','owned','/official.webp'),fakeImg('unknown'),fakeImg('spot_253'),fakeImg('spot_246','',context.map.spot_246)];
 let magazineRequests=0;
 const doc={querySelectorAll:q=>q==='img[data-hero-spot]'?magazineImages:[],head:{appendChild(){}},createElement:()=>({setAttribute(){}}),querySelector:()=>null};
 vm.runInNewContext(magazine,{window:{KIBUN_CONFIG:{placePhotoApiUrl:'https://example.test/photo'},getComputedStyle:()=>({position:'relative'})},document:doc,location:{href:'https://example.test/'},fetch:()=>{magazineRequests++;throw Error('Unexpected Places request')}});
 for(const img of magazineImages.slice(0,ids.length)){
   assert.equal(img.src,magazineMap[img.dataset.heroSpot]);
   assert.equal(img.dataset.heroState,'fallback');
   assert.ok(img.labels.some(l=>l.textContent==='AIイメージ画像'));
 }
 assert.equal(magazineImages[ids.length].src,'/official.webp');
 assert.ok(!magazineImages[ids.length].dataset.approvedIllustration);
 assert.equal(magazineImages[ids.length+1].dataset.heroState,'fallback');
 magazineImages[ids.length+2].onerror();
 assert.equal(magazineImages[ids.length+2].src,'/images/ai/culture-interior.jpg');
 magazineImages[ids.length+3].onerror();
 assert.equal(magazineImages[ids.length+3].src,'/images/ai/culture-interior.jpg');
 assert.equal(magazineRequests,0);
 for(const [path,expected] of [['magazine/make-something/index.html',7],['magazine/japanese-culture-experience/index.html',8]]){
   const html=fs.readFileSync(path,'utf8');
   const tags=(html.match(/<img\b[^>]*data-approved-illustration="1"[^>]*>/g)||[]);
   assert.equal(tags.length,expected,path);
   for(const tag of tags){
     const id=tag.match(/data-hero-spot="([^"]+)"/)[1];
     assert.ok(tag.includes('src="'+magazineMap[id]+'"')&&tag.includes('data-hero-state="fallback"'),tag);
   }
 }
 // All mapped HTML placements must show a local, correctly labelled image before JS runs.
 const path=require('node:path');
 function htmlFiles(base){return fs.readdirSync(base,{withFileTypes:true}).flatMap(e=>e.isDirectory()?htmlFiles(path.join(base,e.name)):e.name.endsWith('.html')?[path.join(base,e.name)]:[]);}
 let jpCount=0,enCount=0;
 for(const [base,english] of [['magazine',false],['en/magazine',true]]){
   for(const file of htmlFiles(base)){
     const html=fs.readFileSync(file,'utf8');
     for(const match of html.matchAll(/(<img\b[^>]*data-hero-spot="([^"]+)"[^>]*>)([^<]*<span\b[^>]*class="kibun-synthetic-photo-note"[^>]*>[^<]*<\/span>)?/g)){
       const [,tag,id,label]=match;
       if(!magazineMap[id]||/data-photo-provider="(?:owned|official_permission|wikimedia_commons|open_license)"/.test(tag))continue;
       assert.ok(tag.includes('src="'+magazineMap[id]+'"')&&tag.includes('data-approved-illustration="1"')&&tag.includes('data-hero-state="fallback"'),file+' '+id);
       assert.ok(label?.includes(english?'AI illustration':'AIイメージ画像'),file+' missing local-language label '+id);
       if(english)enCount++;else jpCount++;
     }
   }
 }
 assert.ok(jpCount>=104&&enCount>=26,'Both languages must pre-render approved illustrations');
 const localized=fakeImg('spot_480');localized.alt='Tokyo Metropolitan Theatre';
 const enDoc={...doc,documentElement:{lang:'en'},querySelectorAll:q=>q==='img[data-hero-spot]'?[localized]:[]};
 vm.runInNewContext(magazine,{window:{KIBUN_CONFIG:{placePhotoApiUrl:'https://example.test/photo'},getComputedStyle:()=>({position:'relative'})},document:enDoc,location:{href:'https://example.test/'},fetch:()=>{throw Error('Unexpected Places request')}});
 assert.ok(localized.alt.includes('not an actual venue or performance photo'));
 assert.ok(localized.labels.some(l=>l.textContent==='AI illustration'));
 const css=fs.readFileSync('magazine/magazine.css','utf8');
 assert.ok(css.includes('.article-spot-media:has(>img[data-approved-illustration="1"])'));
 console.log('Magazine imagery: '+jpCount+' JA and '+enCount+' EN placements, local static labels, no Google calls, licensed photos and fallback preserved');

const english=fs.readFileSync('en/app.js','utf8');
const englishStart=english.indexOf('const APPROVED_SPOT_ILLUSTRATIONS='),englishEnd=english.indexOf('function familyChips',englishStart);
const enContext={escapeHtml:String,enName:s=>s.name};
vm.runInNewContext(english.slice(englishStart,englishEnd)+';globalThis.render=imageBlock;globalThis.map=APPROVED_SPOT_ILLUSTRATIONS;',enContext);
assert.deepEqual(JSON.parse(JSON.stringify(enContext.map)),magazineMap);
for(const id of ids){
  const s={spot_id:id,name:id,hero_image:{type:'ai',url:'legacy.jpg'}};
  const h=enContext.render(s);
  assert.ok(h.includes(magazineMap[id])&&h.includes('AI illustration')&&h.includes('not an actual venue or performance photo'));
  assert.ok(!enContext.render({...s,hero_image:{type:'photo',url:'official.jpg'}}).includes('AI illustration'));
  assert.ok(!enContext.render({...s,media_strategy:{display_mode:'static'}}).includes('AI illustration'));
}
for(const [slug,id] of [['artbar-daikanyama','spot_247'],['crea-base-shinjuku','spot_248']]){
  const page=fs.readFileSync('en/spots/'+slug+'/index.html','utf8');
  assert.ok(page.includes('src="'+magazineMap[id]+'"')&&page.includes('AI illustration — not an actual venue photo.')&&/\<\/div>\s*<p[^>]*>AI illustration — not an actual venue photo\.<\/p>/.test(page));
  assert.ok(page.includes('noindex,follow'),'unreviewed English page stays noindex');
}
const seed=JSON.parse(fs.readFileSync('seed.json','utf8'));
const newExperienceIds=['spot_002','spot_373','spot_376','spot_379'];
for(const id of [...artIds,...kidsIds,...newExperienceIds]){
 assert.ok(context.map[id],id);
 const spot=seed.spots.find(s=>s.spot_id===id);
 assert.equal(spot.hero_image.type,'ai');
 const file='en/spots/'+spot.slug+'/index.html';
 if(!fs.existsSync(file)){assert.ok(['spot_490','spot_492'].includes(id),'Unexpected missing standalone spot page '+id);continue;}
 const html=fs.readFileSync(file,'utf8');
 const head=html.split('</head>')[0];
 assert.ok(html.includes('src="'+magazineMap[id]+'"')&&html.includes('AI illustration — not an actual venue photo.'));
 assert.ok(/<\/div>\s*<p[^>]*>AI illustration — not an actual venue photo\.<\/p>/.test(html),id);
 assert.ok(!head.includes(magazineMap[id]),'Conceptual artwork must not become venue metadata: '+id);
}
console.log('English illustrations use the same mapped images and explicit English disclosure');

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
  console.log('Spot imagery: approved unique local assets across 7 variants; static and verified photos preserved; public Google requests blocked for approved images; audit preserved');
})().catch(error=>{console.error(error);process.exitCode=1});

