// Dedicated, reviewed search landing pages. The remaining spots keep the app detail experience.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const SITE='https://kibuntrip.com';
const read=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
const write=(f,v)=>{const p=path.join(ROOT,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,v)};
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const spots=JSON.parse(read('seed.json')).spots;
const byId=new Map(spots.map(s=>[s.spot_id,s]));
const illustrations=JSON.parse(read('app.js').match(/const APPROVED_SPOT_ILLUSTRATIONS=Object.freeze\((\{[\s\S]*?\})\);/)[1]);
const venuePath=(s,en=false)=>`${en?'/en':''}/spots/${encodeURIComponent(s.slug)}/`;
const copy={
 spot_001:['横浜で小さな子どもと遊ぶ','アンパンマンの世界を見て、体を動かして遊べる施設。キャラクターが好きな子の休日にぴったり。','見たいショーや入館チケットを先に確認して、遊びと食事の時間をゆったり取るのがおすすめ。','yokohama-1yo-rainy',['spot_007','spot_490','spot_019']],
 spot_007:['みなとみらいの室内遊び場','走る・跳ぶ・組み立てる・ごっこ遊びなどを、屋内で楽しめる親子の遊び場。','雨の日も体を動かしたいときに。月齢に合う遊びや利用時間をスタッフ・公式案内で確認しておくと安心。','yokohama-1yo-rainy',['spot_001','spot_490','spot_021']],
 spot_019:['横浜で親子のものづくり体験','インスタントラーメンの歴史に触れ、オリジナルのカップヌードル作りも楽しめるミュージアム。','作品を作る時間と展示を見る時間を分けて考えると計画しやすい。体験ごとの予約方法・対象年齢を確認しよう。','yokohama-experience',['spot_001','spot_021','spot_490']],
 spot_021:['横浜の雨の日の科学体験','宇宙や科学をテーマにした参加型展示とプラネタリウムを楽しめる科学館。','手を動かす展示に時間をかけたい日にも、星空をゆっくり眺めたい日にも。投影回や年齢に合うプログラムを公式で確認。','yokohama-kids',['spot_019','spot_007','spot_490']],
 spot_035:['東京で木のおもちゃと親子遊び','木のおもちゃや手仕事にふれる体験型ミュージアム。0〜2歳向けの木育スペースもある。','乳幼児とじっくり遊ぶ日や、年齢の異なるきょうだいで遊びを選びたい日に。入館方法と対象年齢を事前に確認。','tokyo23-kids',['spot_109','spot_110','spot_492']],
 spot_109:['東京・押上でゆっくり水族館','ペンギンやクラゲを眺められる都市型水族館。東京ソラマチでの買い物や食事と組み合わせやすい。','天候を気にせず、水の生きものを自分のペースで見たい日に。混雑時は時間帯をずらす選択肢も。','tokyo23-kids',['spot_110','spot_035','spot_136']],
 spot_110:['品川で音と光の水族館','光と音の演出と海の生きものが出会う水族館。品川駅近くで立ち寄りやすい。','短めのおでかけや特別感のあるデートに。演出の音や明るさが苦手な子がいる場合はプログラムを先に確認。','tokyo23-kids',['spot_109','spot_035','spot_136']],
 spot_136:['東京でデジタルアート体験','境界のないデジタルアート空間を、自分のペースで歩きながら発見していくミュージアム。','暗い空間や光の演出があるため、子どもの好みを考えて計画。入館時間や服装などの注意事項は公式案内へ。','tokyo23-experience',['spot_491','spot_109','spot_110']],
 spot_102:['横浜で水族館と海辺の一日','複数の水族館、アトラクション、食事や買い物が楽しめる海辺のテーマパーク。','館内で生きものを見る時間と屋外を歩く時間、休憩のバランスを考えると過ごしやすい。雨や強風の日は屋外施設の運行も確認。','yokohama-kids',['spot_490','spot_021','spot_001']],
 spot_490:['横浜ベイサイドの本とデジタル遊び','本とデジタル体験を組み合わせた屋内キッズパーク。2026年10月31日開業。絵本・図鑑を読む時間と体を使う遊びを行き来できる。','UNIQLO PARKの3階。年齢によって遊べる内容・料金が異なり、会員登録が必要。連休は営業・料金カレンダーを確認。','yokohama-kids',['spot_007','spot_001','spot_102']],
 spot_491:['お台場でロボット操縦・対戦体験','2026年10月15日開業。巨大ロボットの操縦、対戦、デジタル合戦や組み立てを体験できる施設。','ROBOT FIGHT対戦は7歳以上かつ身長110cm以上。ほかの体験にも参加条件があるため、年齢に合わせて選び、予約枠を確認。','tokyo23-experience',['spot_136','spot_109','spot_035']],
 spot_492:['青梅で雨の日の室内遊園地','ベビーコーナーからジャングルジム、トランポリン、乗り物までそろう大型室内遊園地。授乳室の案内もある。','保護者同伴で楽しむ施設。年齢差のあるきょうだいで過ごす日に。休日や年末年始は特別料金・短縮営業・休業日があるので公式を確認。','',['spot_035','spot_109','spot_110']]
};
const enCopy={
 spot_490:['Indoor book and digital play in Yokohama','An indoor play space at UNIQLO PARK, open since October 31, 2026, combining books with digital activities.','Age groups and ticket prices vary. Family membership registration is required; check the official holiday schedule before visiting.'],
 spot_491:['Hands-on robot experiences in Odaiba','Opened October 15, 2026, this indoor attraction offers robot piloting, robot battles and other interactive technology activities.','ROBOT FIGHT battles require ages 7+ and height 110 cm+. Check requirements for other activities and book an available time slot or enquire at the venue.'],
 spot_492:['Indoor playground in Ome, West Tokyo','A large indoor playground with a baby area, jungle gym, trampolines, ride-ons and a nursing room.','Children must be accompanied by a guardian. Check holiday admission prices, hours and closure dates on the official website before visiting.']
};
export function isDedicated(id){return Object.hasOwn(copy,id)}
export function makeDedicatedSpotPage(spot,slug=spot.slug,en=false){
 const s=spot,id=s.spot_id, [topic,desc,tip,guide,related]=copy[id], tr=enCopy[id];
 const name=en?s.i18n.en.name:s.name, title=en?`${name} | ${tr[0]} | Kibun Trip`:`${name}｜${topic}｜Kibun Trip`, description=en?tr[1]:desc;
 const canonical=SITE+`${en?'/en':''}/spots/${slug}/`;
 const enFile=path.join(ROOT,'en/spots',slug,'index.html');
 const indexableEn=!!tr||(fs.existsSync(enFile)&&!/<meta[^>]*name="robots"[^>]*content="noindex/i.test(fs.readFileSync(enFile,'utf8')));
 const altLink=indexableEn?`<link rel="alternate" hreflang="ja" href="${SITE}/spots/${slug}/"><link rel="alternate" hreflang="en" href="${SITE}/en/spots/${slug}/"><link rel="alternate" hreflang="x-default" href="${SITE}/spots/${slug}/">`:'';
 const img=s.hero_image?.type==='ai'?illustrations[id]:null;
 const photo=img&&fs.existsSync(path.join(ROOT,img.replace(/^\//,'')))?`<figure><div><img src="${esc(img)}" alt="${esc(name+(en?' — conceptual illustration':'の雰囲気を表現したイメージ'))}" width="1000" height="667"></div><p class="disclosure">${en?'AI illustration — not an actual venue photo.':'AI生成イメージ（実際の施設の写真ではありません）'}</p></figure>`:'';
 const link=(label,href)=>`<a href="${esc(href)}">${esc(label)}</a>`;
 const relatedLinks=related.map(x=>byId.get(x)).filter(x=>x&&(!en||enCopy[x.spot_id]|| (fs.existsSync(path.join(ROOT,'en/spots',x.slug,'index.html'))&&!read('en/spots/'+x.slug+'/index.html').includes('noindex,follow')))).map(x=>`<li>${link(en?(x.i18n?.en?.name||x.name):x.name,venuePath(x,en))}</li>`).join('');
 const tags=en?'':(s.ui_tags||[]).slice(0,5).map(t=>`<span>${esc(t)}</span>`).join('');
 const sourceCheck=tr?(en?'Official site reviewed December 31, 2026.':'公式サイト確認：2026年12月31日。'):'';
 const root=en?'/en/':'/';
 const analytics='<script async src="https://www.googletagmanager.com/gtag/js?id=G-M99DNGD18F"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-M99DNGD18F");</script>';
 const schema=JSON.stringify({"@context":"https://schema.org","@type":"Place",name,url:canonical,description,address:s.address}).replaceAll('<','\\u003c');
 const body=`<!doctype html>
<html lang="${en?'en':'ja'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${canonical}">${altLink}<meta name="robots" content="index,follow,max-image-preview:large"><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/assets/seo-spot-page.css">${analytics}<script type="application/ld+json">${schema}</script></head>
<body class="seo-landing"><header class="landing-head"><a class="brand" href="${root}"><span class="brand-dot"></span>Kibun Trip</a><nav aria-label="${en?'Navigation':'ナビゲーション'}">${link(en?'Spots':'スポット一覧',root+'spots/')}${link(en?'Mood':'今日の気分',root)}</nav></header><main id="spot-landing"><p class="crumb">${link(en?'Home':'トップ',root)} / ${link(en?'Spots':'スポット一覧',root+'spots/')} / ${esc(name)}</p><div class="intro"><p class="region">${esc(en?[s.i18n.en.city,s.i18n.en.prefecture].join(' · '):[s.prefecture,s.city].join(' · '))}</p><h1>${esc(name)}</h1><p class="topic">${esc(en?tr[0]:topic)}</p><p class="lede">${esc(description)}</p>${tags?'<div class="tags">'+tags+'</div>':''}${photo}</div><section><h2>${en?'How to enjoy your visit':'こんな日におすすめ'}</h2><p>${esc(en?tr[2]:tip)}</p></section><section><h2>${en?'Before you go':'おでかけ前に確認'}</h2><dl><dt>${en?'Address':'所在地'}</dt><dd>${esc(s.address)}</dd><dt>${en?'Setting':'屋内・屋外'}</dt><dd>${en?'Indoor':({indoor:'屋内',mostly_indoor:'屋内中心',mixed:'屋内・屋外'}[s.environment]||'公式サイトで確認')}</dd></dl><p class="note">${esc(sourceCheck)} ${en?'Opening times, admission, reservation rules and seasonal schedules can change. Check the official website before you leave.':'営業時間・料金・予約・臨時休館・期間限定情報は変更されることがあります。出発前に公式サイトで最新情報をご確認ください。'}</p><p><a class="official" href="${esc(s.official_url)}" target="_blank" rel="noopener">${en?'Official website':'公式サイトで最新情報を確認'} ↗</a></p><p><a rel="nofollow" href="${root}?spot=${encodeURIComponent(id)}&amp;source=seo_detail">${en?'Open in Kibun’s outing planner':'Kibunの詳細・おでかけプランを見る'} →</a></p></section><section><h2>${en?'More places to explore':'次のおでかけ候補'}</h2>${relatedLinks?'<ul class="related">'+relatedLinks+'</ul>':''}${en?link('Browse all spots','/en/spots/'):link('地域・テーマ別のおでかけガイドを見る',guide?'/guide/'+guide+'/':'/guide/')}</section></main><footer class="landing-foot">${link('Kibun Trip',root)} ${link(en?'Features':'記事',root+'magazine/')} ${link(en?'Plans':'プラン',root+'plans/')} ${link(en?'日本語':'English',venuePath(s,!en))} ${link(en?'About':'Kibunについて','/about.html')}</footer></body></html>\n`;
 return {html:body,canonical};
}
export function syncDedicatedPages(){
 const routeDoc=JSON.parse(read('spots/routes.json')), prev=new Set(routeDoc.routes.map(r=>r.spot_id));
 const added=spots.filter(s=>isDedicated(s.spot_id)&&!prev.has(s.spot_id));
 for(const s of added){routeDoc.routes.push({spot_id:s.spot_id,slug:s.slug,name:s.name,url:SITE+venuePath(s),fallback_file:'seo-spot-'+s.spot_id+'.html'});}
 if(added.length){routeDoc.generated_at='2026-12-31T00:00:00.000Z';write('spots/routes.json',JSON.stringify(routeDoc,null,2));}
 for(const s of spots.filter(s=>isDedicated(s.spot_id))){
  const page=makeDedicatedSpotPage(s);
  write('spots/'+s.slug+'/index.html',page.html);write('seo-spot-'+s.spot_id+'.html',page.html);
  if(enCopy[s.spot_id])write('en/spots/'+s.slug+'/index.html',makeDedicatedSpotPage(s,s.slug,true).html);
 }
 // Upsert rather than regenerating existing directories or redirects.
 for(const file of ['spots/index.html','spots-index.html']){
  let h=read(file);for(const s of added){if(!h.includes('href="'+venuePath(s)+'"'))h=h.replace('</ul></main>',`<li><a href="${venuePath(s)}">${esc(s.name)}</a><small>${esc(s.prefecture+' · '+s.city)}</small></li></ul></main>`);}
  h=h.replace(/(id="directoryActiveCount">)\d+スポット/,`$1${routeDoc.routes.length}スポット`);write(file,h);
 }
 let redirects=read('_redirects');for(const s of added){if(!redirects.includes(venuePath(s)+' /seo-spot-'))redirects=redirects.replace('# END KIBUN SEO GENERATED ROUTES',`${venuePath(s).slice(0,-1)} /seo-spot-${s.spot_id}.html 200\n${venuePath(s)} /seo-spot-${s.spot_id}.html 200\n# END KIBUN SEO GENERATED ROUTES`);}write('_redirects',redirects);
 let hub=read('en/spots/index.html');
 for(const id of Object.keys(enCopy)){const s=byId.get(id),tr=enCopy[id],dest=venuePath(s,true);if(hub.includes('href="'+dest+'"')){hub=hub.replace(new RegExp('data-cats="[^"]*" href="'+dest+'"'),`data-cats="${s.family_profile?.kids_space?'kidsspace family':'family'}" href="${dest}"`);continue;}
  // A future generator can have added a noindex button; remove just that card if present.
  const fallback=new RegExp('<button\\b[^>]*data-en-fallback="'+dest+'"[^>]*>[\\s\\S]*?<\\/button>','g');hub=hub.replace(fallback,'');
  const name=s.i18n.en.name,region=s.i18n.en.city+' · '+s.i18n.en.prefecture;
  hub=hub.replace('</section></main>',`<a class="en-spot-directory-card" data-search="${esc((name+' '+s.name+' '+region+' '+s.city).toLowerCase())}" data-cats="${s.family_profile?.kids_space?'kidsspace family':'family'}" href="${dest}"><div class="en-spot-directory-copy"><small>${esc(region)} · Edited English</small><h3>${esc(name)}</h3><p>${esc(tr[1])}</p></div><span class="browse-spot-arrow">›</span></a></section></main>`);
 }
 hub=hub.replace(/\b489(?= spots| Kibun outing spots| ways to)/g,String(routeDoc.routes.length));write('en/spots/index.html',hub);
 let sm=read('sitemap.xml');for(const s of spots.filter(s=>enCopy[s.spot_id]))for(const dest of [venuePath(s),venuePath(s,true)])if(!sm.includes('<loc>'+SITE+dest+'</loc>'))sm=sm.replace('</urlset>',`  <url><loc>${SITE+dest}</loc></url>\n</urlset>`);write('sitemap.xml',sm);
 console.log(`Dedicated spot pages: ${Object.keys(copy).length} JA / ${Object.keys(enCopy).length} EN; catalog additions: ${added.length}`);
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))syncDedicatedPages();
