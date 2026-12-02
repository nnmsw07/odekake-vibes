#!/usr/bin/env node
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('app.js','utf8');
const start=source.indexOf('const homeSpotVariants='),end=source.indexOf('function googleAuthorHtml',start);
assert.ok(start>=0&&end>start);
const context={window:{KibunMedia:{displayMode:()=> 'kibun_image'},KibunImages:{initialAssetForSpot:()=>''}},escapeHtml:String,imageBadge:()=>'<span>イメージ</span>',imageCredit:()=>'',vibeEmoji:()=>''};
vm.createContext(context);vm.runInContext(source.slice(start,end)+';globalThis.render=imageBlock;globalThis.map=HOME_SPOT_IMAGES;',context);
const ids=['spot_319','spot_320','spot_318','spot_255','spot_253','spot_249','spot_250'];
assert.equal(new Set(ids.map(id=>context.map[id])).size,ids.length);
for(const id of ids){assert.ok(fs.existsSync(context.map[id]));const h=context.render({spot_id:id,name:id,hero_image:{url:'images/ai/culture-interior.jpg',type:'ai'}},'experiencefeature');assert.ok(h.includes(context.map[id])&&h.includes('data-home-curated="1"')&&h.includes('イメージ'));assert.ok(!h.includes('image-fallback'));}
for(const id of ['unknown1','unknown2']){const h=context.render({spot_id:id,name:id,hero_image:{url:'images/ai/culture-interior.jpg',type:'ai'}},'trend');assert.ok(h.includes('images/ai/culture-interior.jpg'));assert.ok(!h.includes('image-fallback'));}
const photo=context.render({spot_id:'spot_319',name:'test',hero_image:{url:'verified.jpg',type:'photo'}},'trend');assert.ok(photo.includes('verified.jpg')&&!photo.includes('data-home-curated'));
console.log('Home spot imagery: 7 unique mapped assets, duplicate fallback preserved, verified photos preserved');
