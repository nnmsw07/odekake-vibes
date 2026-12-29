const seed=window.ODEKAKE_SEED;const {recommend,baseScores,shoppingIntentEligible,hardFilterReason,availabilityConstraintReason=avc=>hardFilterReason({availability_constraints:avc},{allowOvernight:true,includeBrowseOnly:true})}=window.OdekakeRecommender;const {buildPlans,curatedPlanPreview}=window.KibunPlans;const {selectFeaturedSpots}=window.KibunFeatured||{};
const VIBE_UI={comfortable:['assets/vibes/comfortable.svg','季節を心地よく楽しみたい','その日の気候に合う場所へ'],cool:['assets/vibes/cool.svg','涼しく過ごしたい','暑さから逃げる'],nature:['assets/vibes/nature.svg','自然に浸りたい','緑・山・川へ'],extraordinary:['assets/vibes/extraordinary.svg','いつもと違う日にしたい','新しい体験・非日常へ'],scenic:['assets/vibes/scenic.svg','いい景色を見たい','海・街・緑を眺める'],stroll:['assets/vibes/stroll.svg','ぶらぶらしたい','街歩き・寄り道'],relax:['assets/vibes/relax.svg','のんびりしたい','休憩しながら、気ままに'],shopping:['assets/vibes/shopping.svg','買い物を楽しみたい','お店を見て回る'],food:['assets/vibes/food.svg','おいしいものを楽しみたい','食べる・採る・作る'],culture:['assets/vibes/culture.svg','文化にふれたい','アート・音楽・歴史'],animals:['assets/vibes/animals.svg','生きものに会いたい','動物・魚と出会う'],creative:['assets/vibes/creative.svg','何か作りたい','音・工作・表現'],active:['assets/vibes/active.svg','思いっきり遊びたい','身体を動かす'],waterside:['assets/vibes/waterside.svg','水辺へ行きたい','海・川・湖のそばへ']};
const VIBE_GROUPS=[['mood','今日はどんな一日にしたい？',['comfortable','extraordinary','relax']],['activity','今日は何を楽しみたい？',['nature','scenic','stroll','shopping','food','culture','animals','creative','active','waterside']]];
const MOOD_PHOTOS={extraordinary:'assets/mood-v20261229/extraordinary.webp',relax:'assets/mood-v20261229/relax.webp'};
function moodPresentation(k){
  if(k!=='comfortable')return {photo:MOOD_PHOTOS[k],desc:VIBE_UI[k][2]};
  const profile=window.OdekakeRecommender.comfortProfile({weather:$('weatherSelect')?.value||'any'});
  const desc={hot:'暑さを避けて、快適に',cold:'寒い季節も、心地よく',rain:'雨でも楽しめる場所へ',mild:'緑や景色、季節を感じる場所へ'}[profile.mode];
  return {photo:`assets/mood-v20261229/comfortable-${profile.image}.webp`,desc};
}

const AUDIENCE_UI={family:['family','子どもと'],partner:['partner','パートナーと'],solo:['solo','ひとり'],friends:['friends','友だちと'],dog:['dog','わんこと']};
const COLLECTION_UI={family:[['c1','waterside','心地よく過ごす','季節にちょうどいい場所へ',['comfortable']],['c2','nature','近場でのびのび','公園・自然で体を動かす',['nature','active','relax']],['c3','cool','雨でもちゃんと遊びたい','屋内・学び・体験へ',['cool','creative','culture']],['c4','food','親も楽しい日に','ごはんと散歩で無理しない',['food','stroll','relax']]],partner:[['c1','scenic','景色のいい方へ','眺めて、歩いて、ゆっくり',['scenic','stroll','relax']],['c2','food','食べて、歩いて、寄り道','ごはん＋街歩き',['food','stroll','shopping']],['c3','extraordinary','少し特別な一日に','非日常と文化を楽しむ',['extraordinary','culture','food']],['c4 quiet-adult','culture','静かな大人時間','建築・本・庭園へ',['culture','relax','scenic']]],solo:[['c1','culture','ひとりで、じっくり','本・展示・街歩き',['culture','relax','stroll']],['c2','nature','緑のある方へ','自然と景色で整える',['nature','relax','scenic']],['c3','food','ふらっと寄り道','買い物とごはんを自分のペースで',['shopping','food','stroll']],['c4','creative','ちょっと刺激がほしい','文化・創作・非日常',['culture','creative','extraordinary']]],friends:[['c1','shopping','見て、食べて、しゃべる','買い物とごはん中心',['shopping','food','stroll']],['c2','active','せっかくなら盛り上がる','体験と非日常へ',['active','extraordinary','food']],['c3','waterside','外で遊ぶ日','自然・水辺・アクティブ',['nature','waterside','active']],['c4','creative','一緒に何か体験','文化・創作・特別感',['culture','creative','extraordinary']]],dog:[['c1','waterside','海や水辺を歩きたい','港・海・湖を一緒に散歩',['waterside','stroll','relax']],['c2','nature','緑の中をのびのび','公園・森・ドッグランへ',['nature','active','relax']],['c3','food','一緒にカフェへ','テラスと街歩きを楽しむ',['food','stroll','relax']],['c4','shopping','買い物もしたい','ペットフレンドリーな街へ',['shopping','food','stroll']]]};
function vibeIcon(k,cls=''){const src=VIBE_UI[k]?.[0];return src?`<img class="vibe-icon-img ${cls}" src="${src}" alt="" aria-hidden="true">`:'';}
function audienceIcon(k){const name=AUDIENCE_UI[k]?.[0]||'solo';const icons={family:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M4.5 19c.3-4 2-6 4.5-6s4.2 2 4.5 6"/><circle cx="17" cy="10" r="2.2"/><path d="M14.4 18c.3-2.7 1.2-4.2 2.8-4.2 1.5 0 2.4 1.4 2.8 4.2"/></svg>',partner:'<svg viewBox="0 0 24 24"><circle cx="8.5" cy="8" r="2.7"/><circle cx="15.5" cy="8" r="2.7"/><path d="M3.8 19c.4-4 1.9-6 4.7-6s4.3 2 4.7 6M10.8 19c.4-4 1.9-6 4.7-6s4.3 2 4.7 6"/></svg>',solo:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.2"/><path d="M6.5 20c.4-4.8 2.2-7 5.5-7s5.1 2.2 5.5 7"/></svg>',friends:'<svg viewBox="0 0 24 24"><circle cx="6" cy="8.5" r="2.2"/><circle cx="12" cy="7" r="2.5"/><circle cx="18" cy="8.5" r="2.2"/><path d="M2.5 19c.3-3.3 1.5-5 3.5-5 1.1 0 2 .5 2.6 1.3M8 19c.3-4 1.7-6 4-6s3.7 2 4 6M15.4 15.3c.6-.8 1.5-1.3 2.6-1.3 2 0 3.2 1.7 3.5 5"/></svg>',dog:'<svg viewBox="0 0 24 24"><circle cx="7" cy="7.2" r="2.1"/><circle cx="12" cy="5.6" r="2.1"/><circle cx="17" cy="7.2" r="2.1"/><circle cx="5.4" cy="11.8" r="1.8"/><circle cx="18.6" cy="11.8" r="1.8"/><path d="M7.2 17.1c0-3 2.1-5.2 4.8-5.2s4.8 2.2 4.8 5.2c0 1.8-1.4 3-3 3-.8 0-1.4-.3-1.8-.8-.4.5-1 .8-1.8.8-1.6 0-3-1.2-3-3z"/></svg>'};return `<span class="audience-icon" aria-hidden="true">${icons[name]}</span>`;}

const BROWSE_REGIONS=[
  ['all','すべて'],
  ['yokohama','横浜'],['kawasaki','川崎'],['shonan','湘南・鎌倉'],['miura','横須賀・三浦'],['kenou','県央・丹沢'],['hakone','箱根・県西'],['izu','伊豆'],['fuji','御殿場・富士'],
  ['tokyo23','東京23区'],['tama','東京・多摩'],['chiba','千葉'],['saitama','埼玉'],['ibaraki','茨城'],['tochigi','栃木'],['gunma','群馬'],['yamanashi','山梨'],['shizuoka','静岡']
];
const BROWSE_CATEGORIES=[
  ['all','すべて'],['kids','子ども・遊び'],['nature','公園・自然'],['water','水遊び・プール'],['animals','動物・水族館'],
  ['culture','アート・文化・本'],['inbound','日本文化・訪日向け'],['afternoontea','アフタヌーンティー'],['experience','つくる・体験'],['stage','観劇・舞台'],['food','カフェ・グルメ'],['shopping','買い物・複合施設'],['relax','温浴・のんびり'],['stay','泊まる・ホテル']
];
const vibeKeys=Object.keys(VIBE_UI);let selectedVibes=[],selectedAudience=localStorage.getItem('kibun-audience')||'family',lastResult=null,currentOrigin=null,currentOriginLabel='',lastTravelProvider=null,browseRegion='all',browseCategory='all',activePresetRegion='all',activePresetCategory='all',activePresetSpotIds=null,activePresetWalkInOnly=false,activeAcquisitionSource='';let favorites=new Set(JSON.parse(localStorage.getItem('kibun-favorites')||'[]'));
const $=id=>document.getElementById(id),vibeGrid=$('vibeGrid'),recommendBtn=$('recommendBtn'),resultsSection=$('resultsSection'),resultsGrid=$('resultsGrid'),warningBox=$('coverageWarning'),dialog=$('spotDialog'),planDialog=$('planDialog'),browseDialog=$('browseDialog'),trendingGrid=$('trendingGrid'),editorialGrid=$('editorialGrid');

function editorialTitle(s){return s?.editorial?.title||''}function editorialLead(s){return s?.editorial?.lead||''}function editorialMoment(s){return s?.editorial?.moment||''}function editorialBestFor(s){return Array.isArray(s?.editorial?.best_for)?s.editorial.best_for:[]}
function trackEvent(name,params={}){try{if(typeof window.gtag==='function')window.gtag('event',name,params);}catch(e){}}
let kibunStartTracked=false;
function trackKibunStart(trigger='interaction'){if(kibunStartTracked)return;kibunStartTracked=true;trackEvent('kibun_start',{trigger,audience:selectedAudience});}
function installKibunStartTracking(){const hero=document.querySelector('.hero');if(!hero)return;hero.addEventListener('click',e=>{const target=e.target.closest?.('[data-audience],[data-vibe],.collection-card,#locationBtn,#locationSearchBtn,#recommendBtn,#mobileRecommendBtn');if(!target)return;const trigger=target.dataset?.audience?'audience':target.dataset?.vibe?'vibe':target.classList?.contains('collection-card')?'collection':target.id||'interaction';trackKibunStart(trigger);},{capture:true});hero.addEventListener('change',e=>{if(e.target?.matches?.('#ageSelect,#weatherSelect,#timeSelect,#stayModeSelect,#travelModeSelect,#travelLimitSelect'))trackKibunStart('condition');},{capture:true});}
function renderAudience(){const el=$('audiencePicker');el.innerHTML=Object.entries(AUDIENCE_UI).map(([k,[ic,label]])=>`<button type="button" class="audience-chip ${k===selectedAudience?'selected':''}" data-audience="${k}" aria-pressed="${k===selectedAudience}">${audienceIcon(k)}<span class="audience-label">${label}</span></button>`).join('');el.querySelectorAll('[data-audience]').forEach(b=>b.addEventListener('click',()=>{clearAcquisitionScope('audience');selectedAudience=b.dataset.audience;localStorage.setItem('kibun-audience',selectedAudience);renderAudience();updateAudienceUi();}));}
function updateAudienceUi(){$('ageField').hidden=selectedAudience!=='family';$('resultsHeading').innerHTML=selectedAudience==='family'?'子どもとの今日なら、<br>こんな3つの過ごし方。':selectedAudience==='partner'?'ふたりの今日なら、<br>こんな3つの過ごし方。':selectedAudience==='solo'?'ひとりの今日なら、<br>こんな3つの過ごし方。':selectedAudience==='dog'?'わんことの今日なら、<br>こんな3つの過ごし方。':'みんなの今日なら、<br>こんな3つの過ごし方。';const lead=$('audienceLead');if(lead)lead.textContent=selectedAudience==='family'?'年齢や移動の負担も見ながら、一日の組み立てまで提案します。':selectedAudience==='partner'?'景色・食・特別感も含めて、一日の過ごし方を組み立てます。':selectedAudience==='solo'?'静けさや自分のペースも重視して、無理のない一日を提案します。':selectedAudience==='dog'?'犬連れ条件を確認できた場所だけから、散歩・食事・遊びまで一緒に過ごせる休日を提案します。':'一緒に体験できることや食事も含めて、一日の流れを提案します。';renderCollections();}
function renderCollections(){const grid=$('collectionGrid');if(!grid)return;const items=COLLECTION_UI[selectedAudience]||COLLECTION_UI.family;grid.innerHTML=items.map(([cls,icon,title,sub,vibes])=>`<button class="collection-card ${cls}" data-vibes="${vibes.join(',')}"><span class="collection-icon">${vibeIcon(icon,'collection-vibe-icon')}</span><strong>${title}</strong><small>${sub}</small></button>`).join('');grid.querySelectorAll('.collection-card').forEach(btn=>btn.addEventListener('click',()=>{clearAcquisitionScope('collection');selectedVibes=btn.dataset.vibes.split(',').slice(0,3);renderVibes();document.querySelector('.hero').scrollIntoView({behavior:'smooth'});}));}
function renderVibes(){
  const moodKeys=VIBE_GROUPS[0][2],activityKeys=VIBE_GROUPS[1][2];
  const hasMood=selectedVibes.some(k=>moodKeys.includes(k)),hasActivity=selectedVibes.some(k=>activityKeys.includes(k));
  vibeGrid.innerHTML=VIBE_GROUPS.map(([key,title,keys],groupIndex)=>`<section class="vibe-group vibe-group-${key}" data-vibe-group="${key}"><div class="vibe-group-head"><div class="vibe-step-label"><b>STEP ${groupIndex+1}</b><span>${key==='mood'?'まずは、一日のムードから':'気になるものを足す（任意）'}</span></div><div class="vibe-group-copy"><strong>${title}</strong><p>${key==='mood'?'直感でひとつ。あとから変えられます。':'1〜2個選ぶだけで、おすすめが少しあなたらしく。'}</p></div></div><div class="vibe-grid">${keys.map((k,i)=>{const [e,n,d]=VIBE_UI[k];const order=selectedVibes.indexOf(k)+1;const presentation=key==='mood'?moodPresentation(k):null;const moodPhoto=presentation?.photo;const moodClass=key==='mood'?(i===0?' mood-card-primary':' mood-card-secondary'):'';return `<button class="vibe-card ${key==='mood'?'mood-photo-card':'activity-list-card'}${moodClass} ${selectedVibes.includes(k)?'selected':''}" data-vibe="${k}" type="button" aria-pressed="${selectedVibes.includes(k)}">${order?`<span class="vibe-order">${order}</span>`:''}${moodPhoto?`<span class="mood-photo"><img src="${moodPhoto}" alt="" loading="lazy"></span>`:''}<span class="vibe-icon">${vibeIcon(k,'card-vibe-icon')}</span><span class="vibe-text"><span class="vibe-name">${n}</span><span class="vibe-desc">${presentation?.desc||d}</span></span>${key==='activity'?'<span class="activity-arrow" aria-hidden="true">›</span>':''}</button>`}).join('')}</div></section>`).join('');
  vibeGrid.querySelectorAll('.vibe-card').forEach(b=>b.addEventListener('click',()=>toggleVibe(b.dataset.vibe)));
  updateSelectionUi();
}
function toggleVibe(k){
  clearAcquisitionScope('vibe');
  const moodKeys=VIBE_GROUPS[0][2],isMood=moodKeys.includes(k),hadMood=selectedVibes.some(v=>moodKeys.includes(v));
  if(selectedVibes.includes(k)) selectedVibes=selectedVibes.filter(v=>v!==k);
  else if(isMood){selectedVibes=[k,...selectedVibes.filter(v=>!moodKeys.includes(v))].slice(0,3);}
  else if(selectedVibes.length<3) selectedVibes.push(k);
  else selectedVibes=[...selectedVibes.slice(0,2),k];
  renderVibes();
}
function updateWizardProgress(){
  const moodKeys=VIBE_GROUPS[0][2],activityKeys=VIBE_GROUPS[1][2],hasMood=selectedVibes.some(k=>moodKeys.includes(k)),hasActivity=selectedVibes.some(k=>activityKeys.includes(k));
  const hero=document.querySelector('.hero'),steps=document.querySelectorAll('.mood-progress-steps span');
  hero?.classList.toggle('wizard-has-selection',selectedVibes.length>0);hero?.classList.toggle('wizard-has-mood',hasMood);hero?.classList.toggle('wizard-has-activity',hasActivity);
  steps.forEach(s=>s.classList.remove('active','done'));
  if(!hasMood)steps[0]?.classList.add('active');else{steps[0]?.classList.add('done');if(!hasActivity)steps[1]?.classList.add('active');else{steps[1]?.classList.add('done');steps[2]?.classList.add('active');}}
  const dock=$('mobileRecommendDock'),mobileBtn=$('mobileRecommendBtn');if(dock)dock.hidden=true;if(mobileBtn)mobileBtn.disabled=!selectedVibes.length;document.body.classList.remove('mobile-dock-active');
}
function updateSelectionUi(){const hint=$('selectedHint'),tags=$('selectedVibeTags');hint.textContent=selectedVibes.length?`${selectedVibes.length}/3 選択中${selectedVibes.length===3?' · これで十分！':' · 必要ならもう1つ'}`:'まずは一日のムードを1つ選んでください';if(tags)tags.innerHTML=selectedVibes.map((k,i)=>`<span class="selected-vibe-tag"><span class="selected-vibe-tag-order">${i+1}</span>${vibeLabel(k)}</span>`).join('');$('clearVibes').hidden=!selectedVibes.length;recommendBtn.disabled=!selectedVibes.length;updateWizardProgress();}
function context(extra={}){const ageVal=$('ageSelect').value,max=$('travelLimitSelect').value,selectedMinutes=Number($('timeSelect').value),stayRequested=$('stayModeSelect')?.value==='overnight',allowOvernight=stayRequested&&selectedMinutes>=480;const effective=[...new Set(selectedVibes)].slice(0,3);return {selectedVibes:effective,currentDate:new Date().toISOString(),audience:selectedAudience,childAgeMonths:selectedAudience==='family'&&ageVal!==''?Number(ageVal):null,weather:$('weatherSelect').value,availableMinutes:allowOvernight?1080:selectedMinutes,maxTravelMinutes:max?Number(max):null,allowOvernight,stayRequested,...extra};}
function vibeLabel(k){return VIBE_UI[k]?.[1]||k}function vibeEmoji(k){return vibeIcon(k,'inline-vibe-icon')}function findSpot(id){return seed.spots.find(s=>s.spot_id===id)}
const PERFORMANCE_GENRE_JA={ballet:'バレエ',opera:'オペラ',musical:'ミュージカル',theater:'演劇',kabuki:'歌舞伎',noh_kyogen:'能・狂言',classical:'クラシック',dance:'ダンス',live:'ライブ',family:'親子向け'};
const EVENT_TYPE_JA={exhibition:'企画展・展示',seasonal:'季節イベント',family:'親子イベント',workshop:'ワークショップ',festival:'フェス・催事',experience:'体験',show:'ショー'};
function spotAvailable(s,date=new Date()){return !availabilityConstraintReason(s.availability_constraints,{currentDate:date})}
function spotAvailabilityNotice(s){const reason=availabilityConstraintReason(s.availability_constraints);return reason?`<div class="fact-box" role="status"><h4>現在は営業・開催期間外です</h4><p>${escapeHtml(reason)}。最新の営業・開催状況は公式サイトをご確認ください。</p></div>`:''}
function localIsoDate(){return new Date(Date.now()+9*60*60*1000).toISOString().slice(0,10)}
function performanceDateLabel(a,b){const x=new Date(`${a}T00:00:00`),y=new Date(`${b||a}T00:00:00`);return a===(b||a)?`${x.getMonth()+1}/${x.getDate()}`:x.getMonth()===y.getMonth()?`${x.getMonth()+1}/${x.getDate()}–${y.getDate()}`:`${x.getMonth()+1}/${x.getDate()}–${y.getMonth()+1}/${y.getDate()}`}
function upcomingPerformancesForSpot(id){const list=window.KIBUN_PERFORMANCES?.performances||[],today=localIsoDate();return list.filter(p=>p.venue_spot_id===id&&(p.end_date||p.start_date)>=today).sort((a,b)=>a.start_date.localeCompare(b.start_date)).slice(0,4)}
function performanceSectionHtml(spot){if(!spot?.performance_profile)return'';const items=upcomingPerformancesForSpot(spot.spot_id);const cards=items.length?items.map(p=>`<article class="performance-mini-card"><div class="performance-mini-date">${performanceDateLabel(p.start_date,p.end_date)}</div><div class="performance-mini-copy"><small>${PERFORMANCE_GENRE_JA[p.genre]||p.genre}</small><strong>${escapeHtml(p.title)}</strong></div><a href="${escapeHtml(p.official_url||spot.official_url)}" target="_blank" rel="noopener">公式 →</a></article>`).join(''):'<p class="freshness">現在Kibunに登録済みの今後の公演はありません。最新ラインナップは公式サイトで確認してください。</p>';return `<section class="performance-detail-section"><div class="performance-detail-head"><div><p class="eyebrow">WHAT’S ON</p><h3>近日の公演・ライブ</h3></div><a href="/whats-on/?venue=${encodeURIComponent(spot.spot_id)}">この施設の公演をすべて見る →</a></div><div class="performance-mini-list">${cards}</div><p class="freshness">公演データ最終確認: ${escapeHtml(spot.performance_profile.checked_at||'未記録')} · 開演時刻・販売状況は公式を再確認してください。</p></section>`}
function hasUpcomingEvent(e,today){return (e.end_date||e.start_date)>=today&&(e.availability!=='specific_dates'||(e.specific_dates||[]).some(d=>d>=today&&d<=e.end_date))}
function upcomingEventsForSpot(id){const list=window.KIBUN_EVENTS?.events||[],today=localIsoDate();return list.filter(e=>e.venue_spot_id===id&&hasUpcomingEvent(e,today)).sort((a,b)=>a.start_date.localeCompare(b.start_date)).slice(0,5)}
function eventSectionHtml(spot){const items=upcomingEventsForSpot(spot.spot_id);if(!items.length)return'';const cards=items.map(e=>`<article class="performance-mini-card"><div class="performance-mini-date">${performanceDateLabel(e.start_date,e.end_date)}</div><div class="performance-mini-copy"><small>${EVENT_TYPE_JA[e.event_type]||e.event_type}</small><strong>${escapeHtml(e.title)}</strong>${e.venue_label&&e.venue_label!==spot.name?`<span class="event-subvenue">${escapeHtml(e.venue_label)}</span>`:''}</div><a href="${escapeHtml(e.official_url||spot.official_url)}" target="_blank" rel="noopener">公式 →</a></article>`).join('');return `<section class="performance-detail-section event-detail-section"><div class="performance-detail-head"><div><p class="eyebrow">EVENTS & EXPERIENCES</p><h3>今・近日できること</h3></div><a href="/whats-on/?venue=${encodeURIComponent(spot.spot_id)}">この施設の催しをすべて見る →</a></div><div class="performance-mini-list">${cards}</div><p class="freshness">期間イベントは終了後に一覧から外れます。開催時刻・休止・当日受付は公式を再確認してください。</p></section>`}
function renderPerformancePreview(){const root=$('performancePreviewGrid');if(!root)return;const today=localIsoDate(),seen=new Set(),items=[];const perfs=(window.KIBUN_PERFORMANCES?.performances||[]).map(x=>({...x,_kind:'performance',_label:PERFORMANCE_GENRE_JA[x.genre]||'舞台・音楽'}));const events=(window.KIBUN_EVENTS?.events||[]).map(x=>({...x,_kind:'event',_label:EVENT_TYPE_JA[x.event_type]||x.event_type}));const active=x=>x.start_date<=today&&(x.end_date||x.start_date)>=today&&(x._kind==='performance'?x.start_date===(x.end_date||x.start_date):x.availability==='specific_dates'?(x.specific_dates||[]).includes(today):x.availability!=='scheduled_range');const data=[...events,...perfs].filter(x=>hasUpcomingEvent(x,today)).sort((a,b)=>Number(active(b))-Number(active(a))||a.start_date.localeCompare(b.start_date));for(const item of data){if(seen.has(item.venue_spot_id))continue;const sp=findSpot(item.venue_spot_id);if(!sp)continue;seen.add(item.venue_spot_id);items.push([item,sp]);if(items.length>=6)break;}root.innerHTML=items.map(([item,sp])=>`<a class="performance-preview-card" href="/?spot=${sp.spot_id}&source=whats_on_preview"><div class="performance-card-date"><b>${performanceDateLabel(item.start_date,item.end_date)}</b><span>${escapeHtml(item._label)}</span></div><small>${escapeHtml(item.venue_label||sp.name)}</small><h3>${escapeHtml(item.title)}</h3><span>${item._kind==='performance'?'公演を見る':'体験を見る'} →</span></a>`).join('')}
function buzzScore(s){return Number(s?.buzz?.score||0)}
function buzzBadge(s){return buzzScore(s)>=90?`<span class="buzz-badge">KIBUN PICK</span>`:''}
function imageBadge(i){return !i||i.type==='photo'?'':`<span class="image-badge">${i.label||'イメージ'}</span>`}function imageCredit(i,compact=false){if(!i)return'';if(i.type==='photo'){if(i.credit_required===false||!i.credit)return'';const label=[i.credit,i.license].filter(Boolean).join(' · '),cls=compact?'image-credit compact':'image-credit detail-credit';return i.source_url?`<a class="${cls}" href="${i.source_url}" target="_blank" rel="noopener">Photo: ${label}</a>`:`<span class="${cls}">Photo: ${label}</span>`;}return compact?'':`<p class="image-note">※ ${i.credit||'生成イメージ'}。実在施設の正確な外観・内観を示すものではありません。</p>`;}
function handleStaticHeroError(img){const node=img?.parentElement;if(!node)return;node.dataset.staticHeroError='1';node.classList.add('image-fallback');img.style.visibility='hidden';node.querySelector('.image-badge')?.remove();node.querySelector('.image-credit')?.remove();if(!node.querySelector('.image-fallback-mark')){const fallback=document.createElement('span');fallback.className='image-fallback-mark';fallback.textContent='画像を準備中';node.appendChild(fallback);}}
const homeSpotVariants=new Set(['trend','editorialstory','experiencefeature']);
const homePhotoRequests=new Map();
const HOME_PHOTO_LIMIT=6;
// Reviewed, activity-specific Kibun illustrations. Keep the same image across home, results and dialogs. Not venue photographs.
const APPROVED_SPOT_ILLUSTRATIONS=Object.freeze({
  "spot_319": "/assets/sns/article-spot-images/japanese-culture-experience-02.webp",
  "spot_320": "/assets/sns/article-spot-images/japanese-culture-experience-03.webp",
  "spot_318": "/assets/sns/article-spot-images/japanese-culture-experience-01.webp",
  "spot_255": "/assets/sns/article-spot-images/make-something-02.webp",
  "spot_253": "/assets/sns/article-spot-images/make-something-01.webp",
  "spot_249": "/assets/sns/article-spot-images/make-something-03.webp",
  "spot_250": "/assets/kibun-images/v2/pottery_hd.webp",
  "spot_246": "/assets/kibun-images/approved-202612/painting.webp",
  "spot_247": "/assets/kibun-images/approved-202612/daikanyama-painting.webp",
  "spot_248": "/assets/kibun-images/approved-202612/shinjuku-fluid-art.webp",
  "spot_252": "/assets/kibun-images/approved-202612/kintsugi.webp",
  "spot_370": "/assets/kibun-images/approved-202612/ring-making.webp",
  "spot_019": "/assets/kibun-images/approved-202612/noodle-making.webp",
  "spot_479": "/assets/kibun-images/approved-202612/ballet.webp",
  "spot_485": "/assets/kibun-images/approved-202612/orchestra.webp",
  "spot_484": "/assets/kibun-images/approved-202612/noh.webp",
  "spot_488": "/assets/kibun-images/approved-202612/jazz.webp",
  "spot_242": "/assets/kibun-images/approved-202612/kabuki.webp",
  "spot_101": "/assets/kibun-images/approved-202612/gallery.webp",
  "spot_481": "/assets/kibun-images/approved-202612/musical.webp",
  "spot_256": "/assets/kibun-images/approved-202612/washi.webp",
  "spot_243": "/assets/kibun-images/approved-202612/theatre-curtain.webp",
  "spot_244": "/assets/kibun-images/approved-202612/traditional-dance-fan.webp",
  "spot_245": "/assets/kibun-images/approved-202612/contemporary-theatre.webp",
  "spot_480": "/assets/kibun-images/approved-202612/pipe-organ.webp",
  "spot_482": "/assets/kibun-images/approved-202612/opera-score.webp",
  "spot_483": "/assets/kibun-images/approved-202612/revue-costume.webp",
  "spot_486": "/assets/kibun-images/approved-202612/chamber-music.webp",
  "spot_487": "/assets/kibun-images/approved-202612/noh-fan.webp",
  "spot_489": "/assets/kibun-images/approved-202612/family-musical.webp",
  "spot_416": "/assets/kibun-images/approved-202612/music-box.webp",
  "spot_050": "/assets/kibun-images/approved-202612/outdoor-sculpture.webp",
  "spot_053": "/assets/kibun-images/approved-202612/seaside-art.webp",
  "spot_152": "/assets/kibun-images/approved-202612/abstract-gallery.webp",
  "spot_153": "/assets/kibun-images/approved-202612/design-exhibition.webp",
  "spot_436": "/assets/kibun-images/approved-202612/folk-crafts.webp",
  "spot_304": "/assets/kibun-images/approved-202612/modern-art.webp",
  "spot_254": "/assets/kibun-images/approved-202612/food-replica.webp",
  "spot_368": "/assets/kibun-images/approved-202612/glass-engraving.webp",
  "spot_372": "/assets/kibun-images/approved-202612/custom-notebook.webp",
  "spot_375": "/assets/kibun-images/approved-202612/plum-syrup.webp",
  "spot_066": "/assets/kibun-images/approved-202612/japanese-art-history.webp",
  "spot_117": "/assets/kibun-images/approved-202612/art-deco-detail.webp",
  "spot_079": "/assets/kibun-images/approved-202612/art-books.webp",
  "spot_168": "/assets/kibun-images/approved-202612/childrens-literature.webp",
  "spot_027": "/assets/kibun-images/approved-202612/sensory-water.webp",
  "spot_136": "/assets/kibun-images/approved-202612/abstract-light.webp",
  "spot_174": "/assets/kibun-images/approved-202612/projected-art.webp",
  "spot_151": "/assets/kibun-images/approved-202612/goldfish-light.webp",
  "spot_439": "/assets/kibun-images/approved-202612/ceramic-art.webp",
  "spot_440": "/assets/kibun-images/approved-202612/coastal-architecture.webp",
  "spot_446": "/assets/kibun-images/approved-202612/narrative-exhibition.webp",
  "spot_251": "/assets/kibun-images/approved-202612/pottery-wheel.webp",
  "spot_386": "/assets/kibun-images/approved-202612/clay-trinkets.webp",
  "spot_383": "/assets/kibun-images/approved-202612/embroidered-patches.webp",
  "spot_424": "/assets/kibun-images/approved-202612/garden-sculpture.webp",
  "spot_430": "/assets/kibun-images/approved-202612/optical-illusion.webp",
  "spot_007": "/assets/kibun-images/approved-202612/soft-play-obstacles.webp",
  "spot_008": "/assets/kibun-images/approved-202612/indoor-tumble-play.webp",
  "spot_013": "/assets/kibun-images/approved-202612/nature-themed-soft-play.webp",
  "spot_032": "/assets/kibun-images/approved-202612/baby-ocean-play.webp",
  "spot_022": "/assets/kibun-images/approved-202612/indoor-snow-play.webp",
  "spot_028": "/assets/kibun-images/approved-202612/open-ended-art-play.webp",
  "spot_030": "/assets/kibun-images/approved-202612/digital-toy-play.webp",
  "spot_036": "/assets/kibun-images/approved-202612/storybook-soft-play.webp",
  "spot_035": "/assets/kibun-images/approved-202612/wooden-toy-table.webp",
  "spot_166": "/assets/kibun-images/approved-202612/forest-wood-toys.webp",
  "spot_321": "/assets/kibun-images/approved-202612/wooden-baby-play.webp",
  "spot_130": "/assets/kibun-images/approved-202612/storybook-art-play.webp",
  "spot_040": "/assets/kibun-images/approved-202612/indoor-adventure-climb.webp",
  "spot_492": "/assets/kibun-images/approved-202612/trampoline-play.webp",
  "spot_167": "/assets/kibun-images/approved-202612/indoor-rope-adventure.webp",
  "spot_298": "/assets/kibun-images/approved-202612/woodland-net-play.webp",
  "spot_201": "/assets/kibun-images/approved-202612/indoor-sand-buckets.webp",
  "spot_202": "/assets/kibun-images/approved-202612/toddler-support-play.webp",
  "spot_206": "/assets/kibun-images/approved-202612/hands-on-science-play.webp",
  "spot_210": "/assets/kibun-images/approved-202612/urban-pocket-playground.webp",
  "spot_292": "/assets/kibun-images/approved-202612/family-play-craft.webp",
  "spot_293": "/assets/kibun-images/approved-202612/city-soft-slide.webp",
  "spot_294": "/assets/kibun-images/approved-202612/cushion-ball-play.webp",
  "spot_295": "/assets/kibun-images/approved-202612/family-play-cafe.webp",
  "spot_490": "/assets/kibun-images/approved-202612/books-digital-play.webp",
  "spot_285": "/assets/kibun-images/approved-202612/brick-building-play.webp",
  "spot_299": "/assets/kibun-images/approved-202612/net-and-science-play.webp",
  "spot_322": "/assets/kibun-images/approved-202612/wood-and-ball-pit.webp",
  "spot_001": "/assets/kibun-images/approved-202612/colorful-theme-play.webp",
  "spot_100": "/assets/kibun-images/approved-202612/nature-play-cafe.webp",
  "spot_323": "/assets/kibun-images/approved-202612/holiday-kids-play.webp",
  "spot_083": "/assets/kibun-images/approved-202612/forest-play-train.webp",
  "spot_073": "/assets/kibun-images/approved-202612/flower-park-play.webp",
  "spot_099": "/assets/kibun-images/approved-202612/mall-play-corner.webp",
  "spot_055": "/assets/kibun-images/approved-202612/learning-discovery-play.webp",
  "spot_409": "/assets/kibun-images/approved-202612/green-hills-play.webp",
  "spot_002": "/assets/kibun-images/approved-202612/piano-keys-experience.webp",
  "spot_373": "/assets/kibun-images/approved-202612/cacao-chocolate-experience.webp",
  "spot_376": "/assets/kibun-images/approved-202612/watch-movement-experience.webp",
  "spot_379": "/assets/kibun-images/approved-202612/udon-dough-experience.webp"
});
function imageBlock(s,variant='card'){
  const i=s.hero_image;
  const home=homeSpotVariants.has(variant);
  const mapped=i?.type==='ai'&&window.KibunMedia?.displayMode?.(s)!=='static'?APPROVED_SPOT_ILLUSTRATIONS[s.spot_id]:'';
  const curated=mapped||window.KibunImages?.initialAssetForSpot?.(s,i?.url||'')||'';
  // Never remove a working fallback merely because another card uses it.
  const src=curated||i?.url||'';
  const homeAttrs=(home?' data-home-spot="1"':'')+(mapped?' data-approved-illustration="1"':'');
  if(!src)return `<div class="${variant}-image image-shell image-fallback" data-media-spot="${s.spot_id}"${homeAttrs}><span class="image-fallback-mark">${vibeEmoji(Object.entries(s.vibes_seed||{}).sort((a,b)=>b[1]-a[1])[0]?.[0])}</span></div>`;
  const badge=mapped?'<span class="image-badge" title="AI生成のイメージ画像。実在施設・公演の写真ではありません。展示作品も実物ではありません。">AIイメージ</span>':curated?'<span class="image-badge">イメージ</span>':imageBadge(i);
  return `<div class="${variant}-image image-shell" data-media-spot="${s.spot_id}"${homeAttrs}><img src="${escapeHtml(src)}" alt="${escapeHtml(mapped?s.name+'の体験を想定したAIイメージ（実際の施設・公演ではありません）':curated?s.name+'のイメージ':i?.alt||s.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="handleStaticHeroError(this)">${badge}${curated?'':imageCredit(i,true)}</div>`;
}
function googleAuthorHtml(authors=[],compact=false){
  if(compact){const a=authors[0];return a?.displayName?`<span class="gmp-author-name">${a.displayName}</span>`:'';}
  if(!authors.length)return'';
  return `<div class="gmp-authors">${authors.map(a=>`<a class="gmp-author" href="${a.uri||'#'}" target="_blank" rel="noopener">${a.photoUri?`<img src="${a.photoUri}" alt="" loading="lazy">`:''}<span>${a.displayName||'写真投稿者'}</span></a>`).join('')}</div>`;
}
function googleAttributionHtml(p,compact=false){
  const source=p.photoGoogleMapsUri||p.placeGoogleMapsUri||'#';
  if(compact)return `<a class="gmp-attribution compact" style="position:absolute;right:10px;bottom:10px;display:flex;align-items:center;gap:5px;max-width:calc(100% - 20px);max-height:30px;padding:5px 8px;border-radius:10px;background:rgba(255,255,255,.94);font:400 10px/1.2 Roboto,Arial,sans-serif;color:#1f1f1f;text-decoration:none;overflow:hidden;white-space:nowrap;z-index:6" href="${source}" target="_blank" rel="noopener" aria-label="Google Mapsで元の写真を見る">${googleAuthorHtml(p.authors||[],true)}<span class="gmp-brand" style="font:400 10px/1.2 Roboto,Arial,sans-serif;white-space:nowrap" translate="no">Google Maps</span></a>`;
  return `<div class="gmp-attribution detail">${googleAuthorHtml(p.authors||[],false)}<a class="gmp-source-link" href="${source}" target="_blank" rel="noopener"><span class="gmp-brand" translate="no">Google Maps</span> で元の写真を見る →</a></div>`;
}
function preloadHeroImage(url,timeoutMs=8000){
  return new Promise(resolve=>{let settled=false;const finish=ok=>{if(settled)return;settled=true;clearTimeout(timer);resolve(ok);};const probe=new Image();const timer=setTimeout(()=>finish(false),timeoutMs);probe.referrerPolicy='no-referrer';probe.onload=()=>finish(true);probe.onerror=()=>finish(false);probe.src=url;});
}
async function enhanceOnePlacePhoto(node,root=document){
  if(node.dataset.placeEnhanced)return;const s=findSpot(node.dataset.mediaSpot),context=node.dataset.homeSpot==='1'?'home':'detail';if(!s||!window.KibunMedia?.shouldUsePlacePhoto(s,context))return;
  // Keep approved spot illustrations on every public app surface. For other home cards, reuse in-flight
  // requests across repeated appearances, with a six-venue page budget.
  if(node.dataset.approvedIllustration==='1'&&!window.KibunMedia.auditMode)return;
  let request;
  if(context==='home'&&!window.KibunMedia.auditMode){
    if(!homePhotoRequests.has(s.spot_id)){
      if(homePhotoRequests.size>=HOME_PHOTO_LIMIT)return;
      homePhotoRequests.set(s.spot_id,window.KibunMedia.resolvePlacePhoto(s,context));
    }
    request=homePhotoRequests.get(s.spot_id);
  }else request=window.KibunMedia.resolvePlacePhoto(s,context);
  node.dataset.placeEnhanced='loading';const p=await request;if(!p?.photoUri){node.dataset.placeEnhanced='fallback';return;}
  if(context==='home'){
    // Load the actual replacement element before touching the visible fallback.
    // This avoids a second lazy load and a blank card with Google attribution.
    const photo=new Image();
    photo.alt=s.name+'の写真';photo.referrerPolicy='no-referrer';photo.loading='eager';
    const ready=await new Promise(resolve=>{
      let settled=false;const done=ok=>{if(settled)return;settled=true;clearTimeout(timer);resolve(ok);};
      const timer=setTimeout(()=>done(false),8000);
      photo.onload=()=>done(photo.naturalWidth>0);photo.onerror=()=>done(false);photo.src=p.photoUri;
    });
    if(!ready||!node.isConnected){node.dataset.placeEnhanced='fallback';return;}
    const previous=node.querySelector('img');
    const saved=[...node.querySelectorAll('.image-badge,.image-credit,.image-fallback-mark')];
    const wasFallback=node.classList.contains('image-fallback');
    const staticError=node.dataset.staticHeroError;
    photo.onerror=()=>{
      node.querySelector('.gmp-attribution')?.remove();node.classList.remove('google-places-photo');
      node.classList.toggle('image-fallback',wasFallback);
      if(staticError)node.dataset.staticHeroError=staticError;
      if(previous)photo.replaceWith(previous);else photo.remove();
      saved.forEach(el=>node.appendChild(el));node.dataset.placeEnhanced='fallback';
    };
    if(previous)previous.replaceWith(photo);else node.prepend(photo);
    node.classList.remove('image-fallback');delete node.dataset.staticHeroError;
    node.classList.add('google-places-photo');saved.forEach(el=>el.remove());
    node.querySelector('.gmp-attribution')?.remove();node.insertAdjacentHTML('beforeend',googleAttributionHtml(p,true));
    node.dataset.placeEnhanced='1';return;
  }
  let img=node.querySelector('img');if(!img){img=document.createElement('img');img.loading='lazy';img.referrerPolicy='no-referrer';img.alt=s.name;node.prepend(img);}
  const fallbackSrc=img.getAttribute('src')||img.src||'',fallbackAlt=img.alt||s.name,fallbackOnError=img.onerror;
  if(!(await preloadHeroImage(p.photoUri))){node.dataset.placeEnhanced='fallback';return;}
  let restoring=false;
  img.onerror=()=>{if(restoring)return;restoring=true;node.classList.remove('google-places-photo');node.querySelector('.gmp-attribution.compact')?.remove();if(root===dialog)root.querySelector('.dialog-hero .gmp-attribution.detail')?.remove();node.dataset.placeEnhanced='fallback';img.alt=fallbackAlt;img.onerror=fallbackOnError||null;if(fallbackSrc)img.src=fallbackSrc;else fallbackOnError?.call(img);};
  img.style.visibility='';img.src=p.photoUri;img.alt=`${s.name}の写真`;img.referrerPolicy='no-referrer';
  node.classList.remove('image-fallback');node.classList.add('google-places-photo');node.querySelector('.image-badge')?.remove();node.querySelector('.image-credit')?.remove();node.querySelector('.gmp-attribution')?.remove();
  node.insertAdjacentHTML('beforeend',googleAttributionHtml(p,true));
  if(root===dialog){const hero=root.querySelector('.dialog-hero');hero?.querySelector('.image-note,.detail-credit,.gmp-attribution.detail')?.remove();hero?.insertAdjacentHTML('beforeend',googleAttributionHtml(p,false));}
  node.querySelector('.image-fallback-mark')?.remove();
  node.dataset.placeEnhanced='1';
}
function enhancePlacePhotos(root=document){
  if(!window.KIBUN_CONFIG?.placePhotoApiUrl||!window.KIBUN_CONFIG?.placePhotoEnabled)return;
  const nodes=[...root.querySelectorAll('[data-media-spot]')].filter(n=>!n.dataset.placeEnhanced);
  if(!nodes.length)return;
  const max=Number(window.KIBUN_CONFIG?.placePhotoMaxConcurrent||3),queue=[];let active=0;
  const run=()=>{while(active<max&&queue.length){const item=queue.shift();active++;enhanceOnePlacePhoto(item,root).finally(()=>{active--;run();});}};
  const enqueue=n=>{if(!n.dataset.placeQueued){n.dataset.placeQueued='1';queue.push(n);run();}};
  if(!('IntersectionObserver'in window)||root===dialog){nodes.forEach(enqueue);return;}
  const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);enqueue(e.target);}})},{rootMargin:'220px'});
  nodes.forEach(n=>io.observe(n));
}

const HERO_AUDIT=window.KibunMedia?.auditMode===true;
const AUDIT_REASON_UI={
  low_match:['Google上の施設名と一致しません','検索結果は見つかりましたが、Kibunの施設名との一致度が低いため自動採用を止めています。'],
  place_not_found:['Google Placesで候補が見つかりません','施設名を短くしたり、支店名・港名などGoogle Maps上の名前に変えて再検索してください。'],
  no_photo:['Google側に利用できる写真がありません','別名のPlaceがある場合は検索名を変えると写真が見つかることがあります。'],
  api_error:['Google Places APIでエラーが発生しました','API設定・利用上限・一時的なエラーの可能性があります。少し待って再試行してください。'],
  network_error:['通信に失敗しました','通信状態を確認して、もう一度お試しください。'],
  empty_response:['Googleから応答を取得できませんでした','検索名を変えて再検索してください。']
};
function heroAuditSection(s){
  if(!HERO_AUDIT||!window.KibunMedia?.shouldUsePlacePhoto(s))return'';
  const gp=s.media_strategy?.google_places||{};
  return `<section class="hero-audit" data-hero-audit="${s.spot_id}"><div class="hero-audit-head"><div><span class="audit-kicker">PRIVATE · HERO AUDIT</span><h3>Hero写真を選ぶ</h3><p>Google Placesの候補を最大10枚表示します。全部微妙なときは、検索名を変えて再検索できます。</p></div><button class="audit-reset" type="button" data-audit-reset="${s.spot_id}">写真を自動に戻す</button></div><div class="hero-audit-place"><label><span>Google Places 検索名</span><input type="text" data-audit-query value="${escapeHtml(gp.query||s.name)}"></label><label class="audit-address-toggle"><input type="checkbox" data-audit-use-address checked> 住所も検索に使う</label><button type="button" data-audit-search>再検索</button><button type="button" class="audit-place-clear" data-audit-place-clear>Place固定を解除</button></div><div class="hero-audit-match"></div><div class="hero-audit-grid"><div class="audit-loading">候補写真を読み込み中…</div></div><div class="hero-audit-status"></div></section>`;
}
function auditAuthorLabel(c){return (c.authors||[]).map(a=>a.displayName).filter(Boolean).join(' / ')||'Google Maps';}
function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function auditFailureHtml(data){const [title,body]=AUDIT_REASON_UI[data?.reason]||['候補写真を取得できませんでした','検索名を変えて再検索してみてください。'];const matched=data?.matchedPlaceName?`<div class="audit-match-candidate"><small>Google候補</small><strong>${escapeHtml(data.matchedPlaceName)}</strong>${data.matchedAddress?`<span>${escapeHtml(data.matchedAddress)}</span>`:''}</div>`:'';return `<div class="audit-empty"><strong>注意: ${title}</strong><p>${body}</p>${matched}</div>`;}
async function loadHeroAudit(s){
  if(!HERO_AUDIT)return;const box=dialog.querySelector(`[data-hero-audit="${s.spot_id}"]`);if(!box)return;
  const grid=box.querySelector('.hero-audit-grid'),status=box.querySelector('.hero-audit-status'),matchBox=box.querySelector('.hero-audit-match'),queryInput=box.querySelector('[data-audit-query]'),useAddressInput=box.querySelector('[data-audit-use-address]');
  const placeSaved=(window.KibunMedia.getAuditPlaceOverrides?.()||{})[s.spot_id];if(placeSaved){queryInput.value=placeSaved.query||queryInput.value;useAddressInput.checked=placeSaved.use_address!==false;}
  let latest=null;
  const render=async(opts={})=>{
    grid.innerHTML='<div class="audit-loading">候補写真を読み込み中…</div>';matchBox.innerHTML='';status.textContent='';
    const data=await window.KibunMedia.resolvePlacePhotoCandidates(s,Number(window.KIBUN_CONFIG?.heroAuditCandidateCount||10),opts);latest=data;
    const fixed=(window.KibunMedia.getAuditPlaceOverrides?.()||{})[s.spot_id];
    if(data?.matchedPlaceName){matchBox.innerHTML=`<div class="audit-place-result ${data.matchConfidence==='low'?'warning':''}"><div><small>Google Places候補 · 一致度 ${escapeHtml(data.matchConfidence||'-')}</small><strong>${escapeHtml(data.matchedPlaceName)}</strong><span>${escapeHtml(data.matchedAddress||'')}</span></div>${data.placeId?`<button type="button" data-audit-fix-place>${fixed?.place_id===data.placeId?'Place固定済み':'このGoogle施設を固定'}</button>`:''}</div>`;}
    if(!data?.candidates?.length){grid.innerHTML=auditFailureHtml(data);if(data?.reason==='low_match'&&data.placeId)status.textContent='検索名を調整するか、「再検索」で候補写真を確認してから施設を固定してください。';bindFix();return;}
    const overrides=window.KibunMedia.getAuditOverrides?.()||{},saved=overrides[s.spot_id],seedOverride=s.media_strategy?.google_places?.photo_index_override;
    grid.innerHTML=data.candidates.map(c=>`<button class="audit-photo ${c.index===saved?'selected':''}" type="button" data-audit-index="${c.index}"><span class="audit-photo-img"><img src="${c.photoUri}" alt="${escapeHtml(s.name)} Hero候補 ${c.index}" loading="lazy" referrerpolicy="no-referrer"><span class="audit-index">#${c.index}</span>${c.index===data.autoSelectedPhotoIndex?'<span class="audit-auto">AUTO</span>':''}</span><span class="audit-photo-meta"><strong>${c.widthPx||'?'}×${c.heightPx||'?'}</strong><small>${escapeHtml(auditAuthorLabel(c))}</small></span></button>`).join('');
    const describe=()=>{const now=(window.KibunMedia.getAuditOverrides?.()||{})[s.spot_id],pf=(window.KibunMedia.getAuditPlaceOverrides?.()||{})[s.spot_id];const photoText=Number.isInteger(now)?`写真 #${now} を選択中`:Number.isInteger(seedOverride)?`seed固定: #${seedOverride}`:`自動選択: #${data.autoSelectedPhotoIndex??'-'}`;status.textContent=`${photoText}${pf?.place_id?' · Google Place固定済み':''}${data.requiresManualConfirmation?' · 一致度LOWなので目視確認必須':''}`;};describe();
    grid.querySelectorAll('[data-audit-index]').forEach(btn=>btn.addEventListener('click',()=>{const idx=Number(btn.dataset.auditIndex),candidate=data.candidates.find(c=>c.index===idx);if(!candidate)return;window.KibunMedia.setAuditOverride(s.spot_id,idx);grid.querySelectorAll('.audit-photo').forEach(x=>x.classList.toggle('selected',x===btn));const media=dialog.querySelector(`[data-media-spot="${s.spot_id}"]`),img=media?.querySelector('img');if(img)img.src=candidate.photoUri;media?.classList.add('google-places-photo');media?.querySelector('.image-badge')?.remove();media?.querySelector('.image-credit')?.remove();media?.querySelector('.gmp-attribution')?.remove();media?.insertAdjacentHTML('beforeend',googleAttributionHtml(candidate,true));const hero=dialog.querySelector('.dialog-hero');hero?.querySelector('.image-note,.detail-credit,.gmp-attribution.detail')?.remove();hero?.insertAdjacentHTML('beforeend',googleAttributionHtml({...candidate,placeGoogleMapsUri:data.placeGoogleMapsUri},false));describe();}));
    bindFix();
    function bindFix(){matchBox.querySelector('[data-audit-fix-place]')?.addEventListener('click',()=>{if(!latest?.placeId)return;window.KibunMedia.setAuditPlaceOverride(s.spot_id,{query:queryInput.value.trim()||s.name,place_id:latest.placeId,matched_name:latest.matchedPlaceName,matched_address:latest.matchedAddress,use_address:useAddressInput.checked});render({query:queryInput.value.trim()||s.name,placeId:latest.placeId,useAddress:useAddressInput.checked,allowLowMatch:true});});}
  };
  box.querySelector('[data-audit-search]')?.addEventListener('click',()=>{window.KibunMedia.clearCandidateCache?.(s.spot_id);render({query:queryInput.value.trim()||s.name,placeId:'',useAddress:useAddressInput.checked,allowLowMatch:true});});
  queryInput?.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();box.querySelector('[data-audit-search]')?.click();}});
  box.querySelector('[data-audit-place-clear]')?.addEventListener('click',()=>{window.KibunMedia.setAuditPlaceOverride(s.spot_id,null);queryInput.value=s.media_strategy?.google_places?.query||s.name;useAddressInput.checked=true;render({query:queryInput.value,placeId:'',useAddress:true,allowLowMatch:false});});
  box.querySelector('[data-audit-reset]')?.addEventListener('click',async()=>{window.KibunMedia.setAuditOverride(s.spot_id,null);dialog.close();setTimeout(()=>openSpot(s.spot_id),0);});
  await render({query:queryInput.value.trim()||s.name,placeId:placeSaved?.place_id||s.media_strategy?.google_places?.place_id||'',useAddress:useAddressInput.checked,allowLowMatch:false});
}
function installHeroAuditDock(){
  if(!HERO_AUDIT)return;const dock=document.createElement('aside');dock.className='hero-audit-dock';dock.innerHTML=`<span>Hero監査 <small>10枚</small></span><input id="heroAuditSpotSearch" type="search" placeholder="スポット名で検索" aria-label="Hero監査するスポットを検索"><select id="heroAuditSpotSelect" aria-label="監査するスポット"></select><small class="hero-audit-search-count" aria-live="polite"></small><button type="button" id="heroAuditOpen">開く</button><button type="button" id="heroAuditExport">設定を書き出す</button><a class="hero-audit-sns" href="sns-audit/">SNS Audit</a>`;document.body.appendChild(dock);
  const sel=dock.querySelector('#heroAuditSpotSelect'),search=dock.querySelector('#heroAuditSpotSearch'),count=dock.querySelector('.hero-audit-search-count'),openBtn=dock.querySelector('#heroAuditOpen'),allSpots=[...seed.spots];
  const renderOptions=(query='')=>{const q=String(query||'').trim().toLowerCase();const filtered=q?allSpots.filter(s=>[s.name,s.spot_id,s.prefecture,s.city,...(s.aliases||[])].join(' ').toLowerCase().includes(q)):allSpots;const current=sel.value;sel.innerHTML=filtered.length?filtered.map(s=>`<option value="${s.spot_id}">${s.name}</option>`).join(''):'<option value="">該当するスポットがありません</option>';if(filtered.some(s=>s.spot_id===current))sel.value=current;count.textContent=`${filtered.length}/${allSpots.length}`;openBtn.disabled=!filtered.length;};
  renderOptions('');
  search.addEventListener('input',()=>renderOptions(search.value));
  search.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(sel.value)openSpot(sel.value);}});
  openBtn.addEventListener('click',()=>{if(sel.value)openSpot(sel.value);});
  dock.querySelector('#heroAuditExport').addEventListener('click',()=>{const payload=JSON.stringify({photo_index_overrides:window.KibunMedia.getAuditOverrides?.()||{},place_overrides:window.KibunMedia.getAuditPlaceOverrides?.()||{}},null,2);const w=window.open('','_blank');if(w){w.document.write(`<meta name="viewport" content="width=device-width"><pre style="white-space:pre-wrap;font:14px/1.5 monospace;padding:20px">${escapeHtml(payload)}</pre>`);w.document.close();}else prompt('Hero audit export',payload);});
}
function regionMatch(s,key){
  if(key==='all')return true;
  if(key==='chiba')return s.prefecture==='千葉県';
  if(key==='izu')return s.prefecture==='静岡県'&&/伊東市|東伊豆町|熱海市|河津町|下田市/.test(String(s.city||'')+String(s.address||''));
  if(key==='fuji')return s.prefecture==='静岡県'&&/御殿場市|裾野市|富士宮市|富士市/.test(String(s.city||'')+String(s.address||''));
  if(key==='saitama')return s.prefecture==='埼玉県';
  if(key==='ibaraki')return s.prefecture==='茨城県';
  if(key==='tochigi')return s.prefecture==='栃木県';
  if(key==='gunma')return s.prefecture==='群馬県';
  if(key==='yamanashi')return s.prefecture==='山梨県';
  if(key==='shizuoka')return s.prefecture==='静岡県';
  const city=String(s.city||''),addr=String(s.address||''),place=city+addr;
  if(key==='yokohama')return s.prefecture==='神奈川県'&&city.startsWith('横浜市');
  if(key==='kawasaki')return s.prefecture==='神奈川県'&&city.startsWith('川崎市');
  if(key==='shonan')return s.prefecture==='神奈川県'&&/藤沢市|鎌倉市|茅ヶ崎市|平塚市|逗子市|葉山町|大磯町|寒川町/.test(place);
  if(key==='miura')return s.prefecture==='神奈川県'&&/横須賀市|三浦市/.test(place);
  if(key==='kenou')return s.prefecture==='神奈川県'&&/相模原市|厚木市|海老名市|大和市|座間市|綾瀬市|愛川町|清川村|秦野市/.test(place);
  if(key==='hakone')return s.prefecture==='神奈川県'&&/箱根町|小田原市|南足柄市|足柄上郡|足柄下郡|山北町/.test(place);
  if(key==='tokyo23')return s.prefecture==='東京都'&&/区$/.test(city);
  if(key==='tama')return s.prefecture==='東京都'&&!/区$/.test(city);
  return false;
}
function categoryMatch(s,key){
  if(key==='all')return true;if(key==='stay')return !!s.overnight||/hotel_stay|overnight|hotel/.test([s.category_primary,...(s.categories||[])].join('|').toLowerCase());if(s.overnight)return false;const cats=[s.category_primary,...(s.categories||[]),...(s.ui_tags||[])].join('|').toLowerCase(),v=s.vibes_seed||{},e=s.experience_seed||{};
  if(key==='kids')return (s.audience_fit?.family||0)>=85||/kids|baby|toddler|play|playground|family|child/.test(cats);
  if(key==='nature')return (v.nature||0)>=70||/park|nature|garden|forest|greenery|outdoor/.test(cats);
  if(key==='water')return (e.water_contact||0)>=55||(v.waterside||0)>=70||/pool|water|waterside|spa/.test(cats);
  if(key==='animals')return (v.animals||0)>=65||/animal|aquarium|zoo/.test(cats);
  if(key==='culture')return (v.culture||0)>=70||/culture|museum|art|library|literature|temple|architecture/.test(cats);
  if(key==='food')return (v.food||0)>=75||/food|cafe|restaurant|bbq|market|afternoon_tea|hotel_lounge|tea_lounge/.test(cats);
  if(key==='inbound')return ['A','B'].includes(String(s.inbound_profile?.inbound_fit||''))||/japanese_culture/.test(cats)||(s.ui_tags||[]).includes('訪日向け');
  if(key==='afternoontea')return /afternoon_tea|hotel_lounge|tea_lounge|dim_sum_afternoon_tea/.test(cats);
  if(key==='shopping')return typeof shoppingIntentEligible==='function'?shoppingIntentEligible(s):((v.shopping||0)>=75&& !/theme|amusement|aquarium|zoo|pool/.test(String(s.category_primary||'').toLowerCase()));
  if(key==='relax')return (v.relax||0)>=80||/spa|onsen|bath|lounge|relax/.test(cats);
  if(key==='experience')return (e.hands_on||0)>=70||(v.creative||0)>=75||/science|learning|creative|workshop|factory|interactive|hands_on|pottery|craft|kintsugi|glass|fragrance|washi/.test(cats);
  if(key==='stage')return /theater|performing_arts|musical|stage|kabuki/.test(cats);
  return true;
}
// v20.20 acquisition presets + privacy-safe candidate sharing
function hasActiveAcquisitionScope(){
  return Boolean(activeAcquisitionSource||activePresetRegion!=='all'||activePresetCategory!=='all'||activePresetSpotIds||activePresetWalkInOnly);
}
function clearAcquisitionScope(reason='manual_edit'){
  if(!hasActiveAcquisitionScope())return;
  const previousSource=activeAcquisitionSource||'seo_intent';
  activePresetRegion='all';
  activePresetCategory='all';
  activePresetSpotIds=null;
  activePresetWalkInOnly=false;
  activeAcquisitionSource='';
  const params=new URLSearchParams(location.search);
  ['preset','region','category','audience','age','weather','time','vibes','scope_spots','walkin','autostart','source','travel_limit','stay'].forEach(key=>params.delete(key));
  const query=params.toString();
  history.replaceState(null,'',`${location.pathname}${query?'?'+query:''}${location.hash||''}`);
  trackEvent('seo_intent_scope_release',{reason,source:previousSource});
}
function applyAcquisitionPreset(params){
  if(params.get('preset')!=='1')return false;
  const audience=params.get('audience');
  if(audience&&Object.prototype.hasOwnProperty.call(AUDIENCE_UI,audience))selectedAudience=audience;
  const requested=(params.get('vibes')||'').split(',').filter(k=>Object.prototype.hasOwnProperty.call(VIBE_UI,k)).slice(0,3);
  if(requested.length)selectedVibes=requested;
  const region=params.get('region'),category=params.get('category');
  if(BROWSE_REGIONS.some(([k])=>k===region))activePresetRegion=region;
  if(BROWSE_CATEGORIES.some(([k])=>k===category))activePresetCategory=category;
  const rawIds=(params.get('scope_spots')||'').split(',').map(x=>x.trim()).filter(x=>/^spot_\d+$/.test(x));
  activePresetSpotIds=rawIds.length?new Set(rawIds):null;
  activePresetWalkInOnly=params.get('walkin')==='1';
  activeAcquisitionSource=(params.get('source')||'seo_intent').slice(0,80);
  const setValue=(id,value,allowed)=>{const el=$(id);if(!el||value==null||value==='')return;if(!allowed||[...el.options].some(o=>o.value===String(value)))el.value=String(value);};
  setValue('ageSelect',params.get('age'),true);
  setValue('weatherSelect',params.get('weather'),true);
  setValue('timeSelect',params.get('time'),true);
  setValue('travelLimitSelect',params.get('travel_limit'),true);
  setValue('stayModeSelect',params.get('stay'),true);
  trackEvent('seo_intent_open',{source:activeAcquisitionSource,region:activePresetRegion,category:activePresetCategory,audience:selectedAudience,spot_scope_count:activePresetSpotIds?.size||0,walkin_only:activePresetWalkInOnly});
  return true;
}
function scopedSeedForAcquisition(){
  let spots=seed.spots;
  if(activePresetRegion!=='all')spots=spots.filter(s=>regionMatch(s,activePresetRegion));
  if(activePresetCategory!=='all')spots=spots.filter(s=>categoryMatch(s,activePresetCategory));
  if(activePresetSpotIds)spots=spots.filter(s=>activePresetSpotIds.has(s.spot_id));
  if(activePresetWalkInOnly)spots=spots.filter(s=>!s.planning_profile?.reservation_expected);
  return {...seed,spots};
}
function candidateShareItems(){
  const ids=[],seen=new Set();
  for(const p of lastResult?.plans||[]){
    const id=p.primary_spot_id;
    if(id&&!seen.has(id)&&findSpot(id)){seen.add(id);ids.push(id);}
    if(ids.length>=3)break;
  }
  return ids.map(id=>findSpot(id)).filter(Boolean);
}
function candidateShareUrl(items){
  const u=new URL('/',location.origin);
  u.searchParams.set('shared',items.map(s=>s.spot_id).join(','));
  u.searchParams.set('utm_source','share');
  u.searchParams.set('utm_medium','referral');
  return u.toString();
}
async function shareCandidates(){
  const items=candidateShareItems();if(!items.length)return;
  const url=candidateShareUrl(items);
  const text=['今日どこ行く？','Kibunでこの3つ出てきた👇','',...items.map((s,i)=>`${i+1}. ${s.name}`),'','どれがいい？'].join('\n');
  let method='copy';
  try{
    if(navigator.share){method='native';await navigator.share({title:'今日のおでかけ候補｜Kibun Trip',text,url});}
    else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text+'\n'+url);alert('候補のリンクをコピーしました');}
    else{method='prompt';prompt('このリンクを家族や友だちに送ってください',text+'\n'+url);}
    trackEvent('candidate_share',{method,candidate_count:items.length,source:activeAcquisitionSource||'organic'});
  }catch(e){if(e?.name!=='AbortError')trackEvent('candidate_share_error',{method});}
}
function renderCandidateShareBox(){
  document.getElementById('candidateShareBox')?.remove();
  const items=candidateShareItems();if(!items.length)return;
  const box=document.createElement('aside');box.id='candidateShareBox';box.className='candidate-share-box';
  box.innerHTML=`<div><small>DECIDE TOGETHER</small><strong>この3候補、家族に送る？</strong><p>候補だけを共有します。現在地や入力した場所は共有URLに含まれません。</p></div><button type="button" id="candidateShareBtn">この3候補を送る <span>→</span></button>`;
  resultsSection.appendChild(box);
  box.querySelector('#candidateShareBtn')?.addEventListener('click',shareCandidates);
}
function renderSharedCandidates(params){
  const ids=(params.get('shared')||'').split(',').map(x=>x.trim()).filter(x=>/^spot_\d+$/.test(x)).slice(0,3);
  const items=ids.map(findSpot).filter(Boolean);if(!items.length)return false;
  $('resultsHeading').innerHTML='共有された、<br>今日の候補。';
  $('travelResultNote').hidden=false;$('travelResultNote').textContent='家族や友だちから届いた候補です。';
  warningBox.hidden=true;
  resultsGrid.innerHTML=items.map((s,i)=>`<button class="shared-candidate-card" type="button" data-shared-spot="${s.spot_id}"><span class="shared-candidate-num">0${i+1}</span><span><small>${escapeHtml(s.prefecture)} · ${escapeHtml(s.city)}</small><strong>${escapeHtml(s.name)}</strong><em>詳しく見る →</em></span></button>`).join('');
  resultsGrid.querySelectorAll('[data-shared-spot]').forEach(b=>b.addEventListener('click',()=>openSpot(b.dataset.sharedSpot,'shared_candidates')));
  resultsSection.hidden=false;
  document.querySelector('.hero')?.setAttribute('data-shared-entry','1');
  trackEvent('shared_candidates_open',{candidate_count:items.length,utm_source:params.get('utm_source')||'share'});
  setTimeout(()=>resultsSection.scrollIntoView({behavior:'smooth',block:'start'}),80);
  return true;
}
function browseSpotIcon(s){if(s.overnight)return vibeIcon('relax','browse-vibe-icon');const c=[s.category_primary,...(s.categories||[])].join('|').toLowerCase();if(/pool|water/.test(c))return vibeIcon('waterside','browse-vibe-icon');if(/animal|aquarium|zoo/.test(c))return vibeIcon('animals','browse-vibe-icon');if(/library|museum|culture|art|temple/.test(c))return vibeIcon('culture','browse-vibe-icon');if(/food|cafe|restaurant|bbq/.test(c))return vibeIcon('food','browse-vibe-icon');if(/shop|mall|market|complex/.test(c))return vibeIcon('shopping','browse-vibe-icon');if(/park|nature|forest|garden/.test(c))return vibeIcon('nature','browse-vibe-icon');if(/play|kids|baby/.test(c))return vibeIcon('active','browse-vibe-icon');return vibeIcon('extraordinary','browse-vibe-icon');}
function renderBrowseFilters(){
  const regionWrap=$('browseRegionFilters'),categoryWrap=$('browseCategoryFilters');
  if(regionWrap){regionWrap.innerHTML=BROWSE_REGIONS.map(([k,label])=>`<button type="button" class="browse-filter ${k===browseRegion?'selected':''}" data-browse-region="${k}">${label}</button>`).join('');regionWrap.querySelectorAll('[data-browse-region]').forEach(b=>b.addEventListener('click',()=>{browseRegion=b.dataset.browseRegion;trackEvent('browse_filter',{filter_type:'region',filter_value:browseRegion});renderBrowseFilters();renderBrowseGrid();}));}
  if(categoryWrap){categoryWrap.innerHTML=BROWSE_CATEGORIES.map(([k,label])=>`<button type="button" class="browse-filter ${k===browseCategory?'selected':''}" data-browse-category="${k}">${label}</button>`).join('');categoryWrap.querySelectorAll('[data-browse-category]').forEach(b=>b.addEventListener('click',()=>{browseCategory=b.dataset.browseCategory;trackEvent('browse_filter',{filter_type:'category',filter_value:browseCategory});renderBrowseFilters();renderBrowseGrid();}));}
}
function browseFilterLabel(items,key){return items.find(([k])=>k===key)?.[1]?.replace(/^[^\p{L}\p{N}]+/u,'')||'すべて';}
function renderBrowseGrid(){const grid=$('browseGrid');if(!grid)return;const q=String($('browseSearch')?.value||'').trim().toLowerCase();let items=seed.spots.filter(s=>spotAvailable(s)&&regionMatch(s,browseRegion)&&categoryMatch(s,browseCategory));if(q)items=items.filter(s=>[s.name,s.prefecture,s.city,s.address,...(s.aliases||[]),...(s.categories||[]),...(s.ui_tags||[])].join(' ').toLowerCase().includes(q));items.sort((a,b)=>buzzScore(b)-buzzScore(a)||a.name.localeCompare(b.name,'ja'));const total=items.length,shown=items.slice(0,48),parts=[];if(browseRegion!=='all')parts.push(browseFilterLabel(BROWSE_REGIONS,browseRegion));if(browseCategory!=='all')parts.push(browseFilterLabel(BROWSE_CATEGORIES,browseCategory));$('browseCount').textContent=`${parts.length?parts.join(' × ')+' · ':''}${total}スポット${total>48?' · まず48件を表示':''}`;grid.innerHTML=shown.map(s=>`<button class="browse-spot-card" type="button" data-browse-spot="${s.spot_id}"><span class="browse-spot-icon">${browseSpotIcon(s)}</span><span class="browse-spot-copy"><strong>${escapeHtml(s.name)}</strong><small>${escapeHtml(s.prefecture)} · ${escapeHtml(s.city)}</small></span><span class="browse-spot-arrow">→</span></button>`).join('')||'<div class="browse-empty">この「地域 × カテゴリ」の組み合わせはまだ少なめです。条件を1つ広げてみてください。</div>';grid.querySelectorAll('[data-browse-spot]').forEach(b=>b.addEventListener('click',()=>{browseDialog.close();setTimeout(()=>openSpot(b.dataset.browseSpot,'browse'),0);}));}
function openBrowse(){trackEvent('browse_open');browseRegion='all';browseCategory='all';if($('browseSearch'))$('browseSearch').value='';renderBrowseFilters();renderBrowseGrid();browseDialog.showModal();}
function renderEditorial(){if(!editorialGrid)return;const items=[...seed.spots].filter(s=>spotAvailable(s)&&s.editorial?.title&&s.editorial?.lead).sort((a,b)=>(a.editorial?.priority||99)-(b.editorial?.priority||99)).slice(0,10);editorialGrid.innerHTML=items.map(s=>`<button class="editorial-story" type="button" data-editorial="${s.spot_id}"><div class="editorial-story-media">${imageBlock(s,'editorialstory')}</div><div class="editorial-story-copy"><span class="editorial-story-collection">${escapeHtml(s.editorial.collection||'Kibun Story')}</span><strong>${escapeHtml(s.editorial.title)}</strong><small>${escapeHtml(s.name)} · ${escapeHtml(s.prefecture)}</small><p>${escapeHtml(s.editorial.lead)}</p></div></button>`).join('');editorialGrid.querySelectorAll('[data-editorial]').forEach(b=>b.addEventListener('click',()=>{trackEvent('editorial_story_open',{spot_id:b.dataset.editorial,source:'home_editorial'});openSpot(b.dataset.editorial,'editorial');}));enhancePlacePhotos(editorialGrid);}
function renderExperienceFeatures(){const grid=$('experienceFeatureGrid');if(!grid)return;const items=[...seed.spots].filter(s=>spotAvailable(s)&&s.editorial?.experience_feature).sort((a,b)=>(a.editorial?.priority||99)-(b.editorial?.priority||99)).slice(0,8);grid.innerHTML=items.map(s=>`<button class="experience-feature-card" type="button" data-experience-feature="${s.spot_id}"><div class="experience-feature-media">${imageBlock(s,'experiencefeature')}</div><div class="experience-feature-copy"><span>${escapeHtml(s.editorial?.collection||'TRY SOMETHING')}</span><strong>${escapeHtml(s.editorial?.title||s.name)}</strong><small>${escapeHtml(s.name)} · ${escapeHtml(s.city)}</small><p>${escapeHtml(s.editorial?.lead||s.public_copy||'')}</p></div></button>`).join('');grid.querySelectorAll('[data-experience-feature]').forEach(b=>b.addEventListener('click',()=>{trackEvent('editorial_story_open',{spot_id:b.dataset.experienceFeature,source:'home_experience'});openSpot(b.dataset.experienceFeature,'experience_feature');}));enhancePlacePhotos(grid);}
function renderTrending(){if(!trendingGrid)return;const items=typeof selectFeaturedSpots==='function'?selectFeaturedSpots(seed,new Date(),6):[...seed.spots].filter(s=>spotAvailable(s)&&buzzScore(s)>=90).sort((a,b)=>buzzScore(b)-buzzScore(a)).slice(0,6);trendingGrid.innerHTML=items.map(s=>`<button class="trending-card" type="button" data-trending="${s.spot_id}"><div class="trending-media">${imageBlock(s,'trend')}${buzzBadge(s)}</div><div class="trending-copy"><strong>${s.name}</strong><span>${s.prefecture} · ${s.city}</span><small>${s.public_copy||s.buzz?.reason||''}</small></div></button>`).join('');trendingGrid.querySelectorAll('[data-trending]').forEach(b=>b.addEventListener('click',()=>openSpot(b.dataset.trending,'featured')));enhancePlacePhotos(trendingGrid);}
function locationHelpContent(kind){
  const android=/Android/i.test(navigator.userAgent),ios=/iPhone|iPad|iPod/i.test(navigator.userAgent);
  const steps={
    permission_denied:{title:'位置情報の許可がOFFです',body:android?'アドレスバー左のサイト情報 →「権限」→「位置情報」→「許可」に変更してください。Chrome自体の位置情報権限も必要です。':ios?'iPhoneの「設定」→「プライバシーとセキュリティ」→「位置情報サービス」でブラウザを許可し、サイトを再読み込みしてください。':'ブラウザのサイト設定で、このサイトの位置情報を「許可」に変更してください。'},
    position_unavailable:{title:'現在地を特定できませんでした',body:'端末の位置情報をONにして、Wi‑Fiやモバイル通信が使える状態で再度お試しください。屋内では窓際へ移動すると改善することがあります。'},
    timeout:{title:'現在地の取得に時間がかかっています',body:'通信状況やGPSの状態によって時間がかかることがあります。少し待ってから、もう一度お試しください。'},
    unsupported:{title:'このブラウザでは現在地を使えません',body:'最新版のChrome・Safariなど、位置情報に対応したブラウザで開いてください。'},
    insecure_context:{title:'安全な接続が必要です',body:'位置情報はHTTPSのページでのみ利用できます。Kibunの公開URLから開き直してください。'},
    unknown:{title:'現在地を取得できませんでした',body:'位置情報の設定と通信状況を確認して、もう一度お試しください。'}
  };return steps[kind]||steps.unknown;
}
function hideLocationHelp(){const box=$('locationHelp');if(box){box.hidden=true;box.innerHTML='';}}
function originStatus(text){const el=$('locationStatus');if(el)el.textContent=text;}
function setOrigin(origin,label){currentOrigin={lat:Number(origin.lat),lng:Number(origin.lng),accuracy:origin.accuracy??null,source:origin.source||'selected'};trackEvent('origin_select',{method:currentOrigin.source});currentOriginLabel=label||'指定した場所';originStatus(`${currentOriginLabel} から`);$('clearOriginBtn').hidden=false;hideLocationHelp();const candidates=$('locationCandidates');if(candidates)candidates.hidden=true;}
function clearOrigin(){currentOrigin=null;currentOriginLabel='';lastTravelProvider=null;originStatus('出発地は指定なし');$('clearOriginBtn').hidden=true;const candidates=$('locationCandidates');if(candidates){candidates.hidden=true;candidates.innerHTML='';}}
function showLocationHelp(error){const box=$('locationHelp');if(!box)return;const info=locationHelpContent(error?.kind||'unknown');box.hidden=false;box.innerHTML=`<div class="location-help-icon" aria-hidden="true">◎</div><div class="location-help-copy"><strong>${info.title}</strong><p>${info.body}</p><div class="location-help-actions"><button type="button" class="location-help-retry" data-location-retry>現在地をもう一度試す</button><button type="button" class="location-help-skip" data-location-skip>時間指定なしで続ける</button></div></div>`;box.querySelector('[data-location-retry]')?.addEventListener('click',useCurrentLocation);box.querySelector('[data-location-skip]')?.addEventListener('click',()=>{$('travelLimitSelect').value='';hideLocationHelp();});}
function showOriginRequired(){const box=$('locationHelp');if(!box)return;box.hidden=false;box.innerHTML=`<div class="location-help-icon" aria-hidden="true">⌁</div><div class="location-help-copy"><strong>所要時間で絞るには出発地を選んでください</strong><p>「現在地を使う」か、駅名・地名・住所を検索できます。</p><div class="location-help-actions"><button type="button" class="location-help-retry" data-origin-current>現在地を使う</button><button type="button" class="location-help-skip" data-origin-search>場所を入力する</button></div></div>`;box.querySelector('[data-origin-current]')?.addEventListener('click',useCurrentLocation);box.querySelector('[data-origin-search]')?.addEventListener('click',()=>{$('locationQuery')?.focus();});$('originCard')?.scrollIntoView({behavior:'smooth',block:'center'});}
async function useCurrentLocation(){const btn=$('locationBtn');btn.disabled=true;originStatus('現在地を取得中…');hideLocationHelp();try{const pos=await window.KibunTravel.getCurrentPosition();setOrigin({...pos,source:'geolocation'},'現在地');btn.textContent='現在地を更新';return currentOrigin;}catch(e){originStatus('現在地を取得できませんでした');currentOrigin=null;currentOriginLabel='';showLocationHelp(e);return null;}finally{btn.disabled=false;}}
function renderLocationCandidates(items){const box=$('locationCandidates');if(!box)return;if(!items.length){box.hidden=false;box.innerHTML='<p class="location-candidate-empty">場所が見つかりませんでした。駅名や住所を少し変えてみてください。</p>';return;}box.hidden=false;box.innerHTML=items.map((x,i)=>`<button type="button" class="location-candidate" data-location-index="${i}"><strong>${escapeHtml(x.name)}</strong><small>${escapeHtml(x.address||'')}</small></button>`).join('');box.querySelectorAll('[data-location-index]').forEach(b=>b.addEventListener('click',()=>{const x=items[Number(b.dataset.locationIndex)];setOrigin({...x,source:'google_places'},x.name);$('locationQuery').value=x.name;}));}
async function searchOrigin(){const input=$('locationQuery'),btn=$('locationSearchBtn'),q=String(input?.value||'').trim();if(!q){input?.focus();return;}btn.disabled=true;originStatus('場所を検索中…');hideLocationHelp();try{const items=await window.KibunTravel.searchLocations(q);trackEvent('origin_search',{result_count:items.length});renderLocationCandidates(items);originStatus(items.length?'候補から出発地を選んでください':'場所が見つかりませんでした');}catch(e){trackEvent('origin_search_error');originStatus('場所検索に失敗しました');const box=$('locationHelp');if(box){box.hidden=false;box.innerHTML='<div class="location-help-icon" aria-hidden="true">⌕</div><div class="location-help-copy"><strong>場所を検索できませんでした</strong><p>通信状況を確認するか、現在地を使ってください。</p></div>';}}finally{btn.disabled=false;}}
async function prepareTravel(ctx){if(!ctx.maxTravelMinutes||!currentOrigin)return {...ctx,maxTravelMinutes:null};const scopedSeed=scopedSeedForAcquisition();const preliminary=scopedSeed.spots.filter(s=>spotAvailable(s)).map(s=>[s,baseScores(s,{...ctx,maxTravelMinutes:null})]).sort((a,b)=>b[1].overall-a[1].overall).slice(0,Number(window.KIBUN_CONFIG?.travelEstimateCandidateLimit||40)).map(x=>x[0]);originStatus(`${currentOriginLabel||'出発地'} · 所要時間を計算中…`);const out=await window.KibunTravel.getTimes(preliminary,currentOrigin,$('travelModeSelect').value);lastTravelProvider=out.provider;originStatus(`${currentOriginLabel||'出発地'} · ${out.provider==='google_routes'?'実ルート':'概算'}`);return {...ctx,travelMinutesBySpot:out.times,requireKnownTravel:true};}
async function renderRecommendations(){recommendBtn.disabled=true;recommendBtn.classList.add('loading');try{const base=context();if(base.maxTravelMinutes&&!currentOrigin){showOriginRequired();return;}const ctx=await prepareTravel(base),scopedSeed=scopedSeedForAcquisition();lastResult=recommend(scopedSeed,ctx);const displayMinutes=Number($('timeSelect').value||180);lastResult.plans=buildPlans(scopedSeed,lastResult,ctx,{displayMinutes});trackEvent('recommendation_generate',{acquisition_source:activeAcquisitionSource||'organic',preset_region:activePresetRegion,preset_category:activePresetCategory,audience:selectedAudience,vibe_count:selectedVibes.length,vibe_keys:selectedVibes.join('|'),available_minutes:displayMinutes,stay_mode:$('stayModeSelect')?.value||'day',travel_mode:$('travelModeSelect').value,travel_limit:Number(base.maxTravelMinutes||0),origin_method:currentOrigin?.source||'none',result_count:lastResult.recommendations.length,plan_count:lastResult.plans.length,single_plan_count:lastResult.plans.filter(p=>p.type==='single').length});warningBox.hidden=!lastResult.coverage_warning;warningBox.textContent=lastResult.coverage_warning||'';if(!lastResult.plans.length)resultsGrid.innerHTML=`<article class="result-card empty-result"><div class="empty-icon" aria-hidden="true">⌁</div><h3>この条件、まだ開拓中です。</h3><p class="editorial">条件を少し広げるか、所要時間を長めにしてみてください。</p></article>`;else{resultsGrid.innerHTML=lastResult.plans.map(planCard).join('');wirePlanActions();enhancePlacePhotos(resultsGrid);}const note=$('travelResultNote');if(base.maxTravelMinutes&&currentOrigin){note.hidden=false;note.innerHTML=`${escapeHtml(currentOriginLabel||'出発地')}から · ${$('travelModeSelect').value==='drive'?'車':'公共交通'}・${base.maxTravelMinutes}分以内｜${lastTravelProvider==='google_routes'?'実ルート時間 · <span translate="no">Google Maps</span>':'現在は概算時間'}`;}else note.hidden=true;resultsSection.hidden=false;renderCandidateShareBox();const mobileDock=$('mobileRecommendDock');if(mobileDock)mobileDock.hidden=true;document.body.classList.remove('mobile-dock-active');setTimeout(()=>resultsSection.scrollIntoView({behavior:'smooth',block:'start'}),50);}catch(error){console.error('Kibun recommendation failed',error);trackEvent('recommendation_error',{message:String(error?.message||error).slice(0,120)});warningBox.hidden=false;warningBox.textContent='候補を読み込めませんでした。通信状況を確認して、もう一度お試しください。';resultsGrid.innerHTML='<article class="result-card empty-result"><h3>候補の読み込みに失敗しました</h3><p class="editorial">条件を変えずに、もう一度お試しください。</p></article>';resultsSection.hidden=false;}finally{recommendBtn.disabled=false;recommendBtn.classList.remove('loading');}}
function planCard(plan){const primary=findSpot(plan.primary_spot_id),css=plan.slot==='best_match'?'best':plan.slot==='adventure'?'adventure':'easy',travel=plan.travel_minutes!=null?`<span class="travel-chip">${$('travelModeSelect').value==='drive'?'車':'電車'} ${lastTravelProvider==='google_routes'?'':'約'}${plan.travel_minutes}分</span>`:'';const steps=(plan.steps||[]).map((st,i)=>{const s=findSpot(st.spot_id);return s?`<div class="plan-stop"><span class="plan-stop-num">${i+1}</span><span class="plan-stop-copy"><small>${escapeHtml(st.label)}</small><strong>${escapeHtml(s.name)}</strong></span></div>`:''}).join('');const after=plan.after_suggestion?findSpot(plan.after_suggestion.spot_id):null,afterHint=after?`<div class="plan-after-hint"><span>＋ 帰る前に寄るなら</span><strong>${escapeHtml(after.name)}</strong></div>`:'';return `<article class="result-card plan-card ${css}"><div class="card-media">${imageBlock(primary,'card')}${buzzBadge(primary)}<div class="slot-chip">${escapeHtml(plan.slot_label||'今日の案')}</div>${travel}<div class="match-chip"><span>今日との相性</span><strong>${Math.round(plan.score||70)}<small>%</small></strong></div></div><div class="card-content"><div class="plan-card-meta"><span>${plan.curated?'KIBUN EDIT':plan.type==='single'?'ONE PLACE':plan.type==='overnight'?'STAY PLAN':'DAY PLAN'}</span><span>${escapeHtml(plan.duration_label)}</span></div><h3 class="plan-title">${escapeHtml(plan.title)}</h3><p class="editorial plan-lead">${escapeHtml(plan.lead)}</p><div class="plan-stops">${steps}</div>${afterHint}<div class="card-actions"><button class="detail-btn plan-detail-btn" data-plan="${escapeHtml(plan.plan_id)}">この過ごし方を見る <span>→</span></button></div></div></article>`;}
function wirePlanActions(){resultsGrid.querySelectorAll('[data-plan]').forEach(b=>b.addEventListener('click',()=>{const p=lastResult?.plans?.find(x=>x.plan_id===b.dataset.plan);if(p)openPlan(p);}));}
function openPlan(plan){if(!planDialog)return;const primary=findSpot(plan.primary_spot_id);trackEvent('plan_open',{plan_id:plan.plan_id,plan_type:plan.type,spot_count:plan.spot_ids?.length||0,primary_spot_id:plan.primary_spot_id});const stepHtml=(plan.steps||[]).map((st,i)=>{const s=findSpot(st.spot_id);if(!s)return'';const stay=s.overnight?'泊まる':`滞在 約${Math.round((s.stay_minutes_seed||120)/60*10)/10}時間`;return `<article class="plan-dialog-stop"><div class="plan-dialog-num">${String(i+1).padStart(2,'0')}</div><div class="plan-dialog-stop-copy"><p>${escapeHtml(st.label)} · ${escapeHtml(stay)}</p><h3>${escapeHtml(s.name)}</h3><span>${escapeHtml(s.editorial?.lead||s.public_copy||'')}</span><button type="button" data-plan-spot="${s.spot_id}">この場所を詳しく見る →</button></div></article>`;}).join('');const after=plan.after_suggestion?findSpot(plan.after_suggestion.spot_id):null,afterHtml=after?`<section class="plan-after-section"><p class="eyebrow">AFTER</p><h3>帰る前に、もう少し。</h3><p>${escapeHtml(plan.after_suggestion.lead||'予定に余裕があれば、近くでひと休み。')}</p><article class="plan-after-card"><div><small>CAFE / RESTAURANT</small><strong>${escapeHtml(after.name)}</strong><span>${escapeHtml(after.public_copy||'')}</span></div><button type="button" data-plan-after="${after.spot_id}">詳しく見る →</button></article></section>`:'';$('planDialogContent').innerHTML=`<div class="plan-dialog-media">${imageBlock(primary,'plandialog')}</div><div class="plan-dialog-hero"><p class="eyebrow">TODAY'S PLAN · ${escapeHtml(plan.duration_label)}</p><h2>${escapeHtml(plan.title)}</h2><p>${escapeHtml(plan.lead)}</p>${plan.availability_note?`<p class="plan-caution"><strong>いまのご案内：</strong>${escapeHtml(plan.availability_note)}</p>`:''}<div class="info-pills"><span class="info-pill strong-pill">${plan.type==='single'?'1つの場所をじっくり':plan.type==='overnight'?'泊まりも含める':(plan.spot_ids?.length||0)>=3?'3つで一日をつなぐ':'2つをゆるくつなぐ'}</span><span class="info-pill">${audienceIcon(selectedAudience)} ${escapeHtml(AUDIENCE_UI[selectedAudience][1])}</span></div></div><div class="plan-dialog-body"><p class="eyebrow">FLOW</p><h3 class="plan-flow-title">この日の流れ</h3><div class="plan-dialog-stops">${stepHtml}</div>${afterHtml}<p class="plan-caution">順番と滞在時間は目安です。営業時間・予約状況・移動時間は各施設の最新情報を確認してください。</p></div>`;planDialog.showModal();planDialog.querySelectorAll('[data-plan-spot]').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.planSpot;trackEvent('plan_spot_open',{plan_id:plan.plan_id,spot_id:id});planDialog.close();openSpot(id,'plan');}));planDialog.querySelectorAll('[data-plan-after]').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.planAfter;trackEvent('plan_after_spot_open',{plan_id:plan.plan_id,spot_id:id});planDialog.close();openSpot(id,'plan_after');}));requestAnimationFrame(()=>enhancePlacePhotos(planDialog));}
function audienceLabel(aud=selectedAudience){return aud==='family'?'子どもと行きやすい':aud==='partner'?'ふたりで楽しみやすい':aud==='solo'?'ひとりで過ごしやすい':aud==='dog'?'わんこと行きやすい':'みんなで楽しみやすい';}
function audienceCopy(s,aud=selectedAudience){if(s.audience_copy?.[aud])return s.audience_copy[aud];if(editorialLead(s))return editorialLead(s);if(aud==='family')return s.public_copy||'';const v=s.vibes_seed||{},e=s.experience_seed||{};if(aud==='partner'){if((v.shopping||0)>=80&&(v.food||0)>=70)return 'お店を見たり食事をしたり、寄り道しながらふたりの時間を作りやすい。';if((v.scenic||0)>=80)return '景色を眺めながら、急ぎすぎずふたりで過ごしたい日に。';if((v.culture||0)>=80)return '展示や建築を一緒に見ながら、自然に会話が生まれるような休日に。';return 'ふたりで気分を変えながら、ゆっくり楽しみやすいスポット。';}if(aud==='solo'){if((e.quietness||0)>=75||(v.relax||0)>=85)return '自分のペースを崩さず、気になったところだけじっくり楽しみやすい。';if((v.culture||0)>=80)return 'ひとりでじっくり見て回りたい日に向く。';if((v.stroll||0)>=80)return '目的を決めすぎず、気ままに歩いて気分転換しやすい。';return '予定を詰めず、自分のペースで楽しみやすいスポット。';}if(aud==='dog'){const p=s.pet_profile||{};if((v.waterside||0)>=80)return '海や水辺を一緒に歩きながら、飼い主も景色を楽しみたい日に。';if((v.food||0)>=80)return '散歩だけで終わらず、犬同伴で食事やカフェも楽しみたい日に。';if(p.dog_run)return '散歩に加えて、ドッグランや犬向け設備も使いたい日に。';return 'わんこと一緒に、無理なく気分転換できる休日に。';}if((v.active||0)>=80||(e.hands_on||0)>=75)return '一緒に体験したり動いたり、友だちと盛り上がりやすい。';if((v.shopping||0)>=80||(v.food||0)>=80)return '見て、食べて、寄り道して。みんなで過ごし方を選びやすい。';return '友だちと話しながら、気軽に一緒の時間を楽しみやすい。';}
function audienceInsight(s,aud=selectedAudience){const e=s.experience_seed||{},v=s.vibes_seed||{},chips=[];if(aud==='family'){if((e.stroller_fit||0)>=80)chips.push('ベビーカー向き');if((e.baby_fit||0)>=80)chips.push('乳幼児と行きやすい');if((e.parent_rest||0)>=75)chips.push('大人も休みやすい');}else if(aud==='partner'){if((v.scenic||0)>=80)chips.push('景色を楽しめる');if((v.food||0)>=80)chips.push('食事も楽しみやすい');if((v.relax||0)>=80)chips.push('ゆっくり話せる');if((s.adult_enjoyment_seed||0)>=85)chips.push('大人満足度高め');}else if(aud==='solo'){if((e.quietness||0)>=75)chips.push('静かに過ごしやすい');if((e.planning_friction||50)<=25)chips.push('ふらっと行きやすい');if((v.culture||0)>=80)chips.push('じっくり見られる');if((v.stroll||0)>=80)chips.push('気ままに歩ける');}else if(aud==='dog'){const p=s.pet_profile||{};if((p.access||[]).some(x=>String(x).includes('leash')))chips.push('リードで歩ける');if((p.areas||[]).some(x=>String(x).includes('terrace')))chips.push('テラス利用');if(p.dog_run)chips.push('ドッグランあり');if((p.access||[]).some(x=>/cart|carrier/.test(String(x))))chips.push('カート・キャリー条件あり');}else{if((e.hands_on||0)>=75)chips.push('一緒に体験');if((v.food||0)>=80)chips.push('食事も楽しめる');if((v.shopping||0)>=80)chips.push('見て回れる');if((v.active||0)>=80)chips.push('盛り上がりやすい');}return chips.slice(0,3);}
function translateReason(t){for(const k of vibeKeys)if(t.startsWith(k+' '))return t.replace(k,vibeLabel(k));return t;}
function instagramIcon(){return `<svg class="instagram-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.7" r="1.1" fill="currentColor"/></svg>`}function getInstagramSocial(s){return(s.social_embeds||[]).find(x=>x.platform==='instagram')||null}function instagramSearchQuery(s){return [s.name,s.city].filter(Boolean).join(' ').trim()}function instagramSearchUrl(s){const q=instagramSearchQuery(s);return `https://www.instagram.com/popular/${encodeURIComponent(q)}/`}function instagramFallbackUrl(s){const q=`site:instagram.com ${instagramSearchQuery(s)}`;return `https://www.google.com/search?q=${encodeURIComponent(q)}`}function instagramSearchLink(s){return `<div class="instagram-search-actions"><a class="instagram-search-link" data-instagram-search="1" href="${instagramSearchUrl(s)}" target="_blank" rel="noopener noreferrer"><span>${instagramIcon()} Instagramで投稿を見る</span><small>スポット名の人気投稿・Reelを開く</small><b>→</b></a><a class="instagram-search-fallback" data-instagram-search-fallback="1" href="${instagramFallbackUrl(s)}" target="_blank" rel="noopener noreferrer">開けない場合はWebでInstagram投稿を検索 →</a></div>`}function socialSection(s){const x=getInstagramSocial(s);const search=instagramSearchLink(s);if(!x)return `<section class="social-peek social-search-only"><div class="social-peek-head"><span class="social-brand">${instagramIcon()} Instagram</span><h3>行く前に、リアルな雰囲気を見る</h3><p>Instagramの人気投稿ページを開きます。Instagram側の状態で開けない場合は、下のWeb検索を使えます。</p></div>${search}</section>`;const title=x.display_title||'この場所の雰囲気をのぞく',copy=x.preview_copy||'公式Instagramで実際の雰囲気を見てみる。';if(x.reel_url)return `<section class="social-peek"><div class="social-peek-head"><span class="social-brand">${instagramIcon()} Instagram</span><h3>${title}</h3><p>${copy}</p></div><div class="instagram-embed-wrap"><blockquote class="instagram-media" data-instgrm-permalink="${x.reel_url}" data-instgrm-version="14"></blockquote></div><a class="social-fallback-link" href="${x.reel_url}" target="_blank" rel="noopener noreferrer">InstagramでReelを開く →</a>${search}</section>`;return `<section class="social-peek"><div class="social-peek-head"><span class="social-brand">${instagramIcon()} Instagram</span><h3>${title}</h3><p>${copy}</p></div><a class="instagram-profile-card" href="${x.account_url}" target="_blank" rel="noopener noreferrer"><span class="instagram-profile-mark">${instagramIcon()}</span><span class="instagram-profile-copy"><strong>${x.account_handle||'公式Instagram'}</strong><small>写真やReelを見る</small></span><span class="instagram-profile-arrow">→</span></a>${search}</section>`;}
function processInstagramEmbeds(){if(!document.querySelector('.instagram-media[data-instgrm-permalink]'))return;if(window.instgrm?.Embeds?.process)return window.instgrm.Embeds.process();if(document.querySelector('script[data-kibun-instagram-embed]'))return;const sc=document.createElement('script');sc.async=true;sc.src='https://www.instagram.com/embed.js';sc.dataset.kibunInstagramEmbed='true';sc.onload=()=>window.instgrm?.Embeds?.process?.();document.body.appendChild(sc);}
function currentTravelFor(id){return lastResult?.input?.travelMinutesBySpot?.[id]??null}
function petSupportHtml(s){const p=s?.pet_profile;if(!p||p.status!==true)return'';const chips=[];if((p.access||[]).some(x=>String(x).includes('leash')))chips.push('リードOK');if((p.areas||[]).some(x=>String(x).includes('terrace')))chips.push('テラスOK');if((p.access||[]).some(x=>/cart|carrier/.test(String(x))))chips.push('カート・キャリー条件あり');if(p.dog_run)chips.push('ドッグランあり');if(p.size_note&&/大型/.test(p.size_note))chips.push('大型犬の条件あり');const note=p.note||'';return `<section class="audience-detail pet-support"><p class="eyebrow">WITH DOG</p><h3>わんこと行く前に</h3><div class="audience-insight-chips">${chips.map(x=>`<span>${escapeHtml(x)}</span>`).join('')}</div>${note?`<p class="pet-support-note">${escapeHtml(note)}</p>`:''}${p.temporary_note?`<p class="pet-support-alert"><strong>いまの注意：</strong>${escapeHtml(p.temporary_note)}</p>`:''}<p class="freshness">犬連れ情報の最終確認: ${escapeHtml(p.checked_at||'未記録')} · <a href="${escapeHtml(p.source_url||s.official_url)}" target="_blank" rel="noopener">公式条件を見る →</a></p></section>`;}
function visitorSupportHtml(s){const p=s?.inbound_profile;if(!p)return'';const chips=[];if(p.japanese_culture)chips.push('日本文化体験');const onsite=Array.isArray(p.onsite_languages)?p.onsite_languages:[];if(onsite.includes('en'))chips.push('英語対応あり');else if(p.onsite_note&&/英語対応保証/.test(p.onsite_note))chips.push('英語対応オプションあり');const booking=Array.isArray(p.booking_languages)?p.booking_languages:[];if(booking.includes('en')&&!onsite.includes('en'))chips.push('英語の予約ページあり');if(['A','B'].includes(String(p.inbound_fit||'')))chips.push('訪日ゲストにも');const note=p.onsite_note||p.booking_language_note||'';return `<section class="audience-detail visitor-support"><p class="eyebrow">VISITOR SUPPORT</p><h3>日本を体験したい人にも</h3><div class="audience-insight-chips">${chips.map(x=>`<span>${escapeHtml(x)}</span>`).join('')}</div>${note?`<p class="freshness">${escapeHtml(note)}</p>`:''}</section>`;}
function openSpot(id,source='unknown'){const s=findSpot(id);if(!s)return;trackEvent('spot_open',{spot_id:s.spot_id,spot_name:s.name,source});trackEvent('select_content',{content_type:'spot',item_id:s.spot_id,spot_name:s.name,source});const ranked=Object.entries(window.OdekakeRecommender.spotVibeScores(s,lastResult?.input||context())).sort((a,b)=>b[1]-a[1]).slice(0,7),d=s.dynamic_snapshot||{},travel=currentTravelFor(id),aud=s.audience_fit?.[selectedAudience]??'-',insights=audienceInsight(s),edited=Boolean(editorialTitle(s)),bestFor=editorialBestFor(s);const heroTitle=edited?`<p class="dialog-place-name">${escapeHtml(s.name)}</p><h2 class="dialog-editorial-title">${escapeHtml(editorialTitle(s))}</h2>`:`<h2>${escapeHtml(s.name)}</h2>`;const storyMeta=edited?`<div class="editorial-meta">${editorialMoment(s)?`<span>こんな日に · ${escapeHtml(editorialMoment(s))}</span>`:''}${s.editorial?.collection?`<span>${escapeHtml(s.editorial.collection)}</span>`:''}</div>`:'';const bestForHtml=bestFor.length?`<section class="editorial-bestfor"><p class="eyebrow">BEST FOR</p><div>${bestFor.map(x=>`<span>${escapeHtml(x)}</span>`).join('')}</div></section>`:'';$('dialogContent').innerHTML=`<div class="dialog-media">${imageBlock(s,'dialog')}</div><div class="dialog-hero ${edited?'editorial-dialog-hero':''}"><p class="eyebrow">${s.prefecture} · ${s.category_primary}</p>${heroTitle}<p class="dialog-copy">${escapeHtml(audienceCopy(s))}</p>${storyMeta}<div class="info-pills">${travel!=null?`<span class="info-pill strong-pill">${$('travelModeSelect').value==='drive'?'車':'電車'} ${lastTravelProvider==='google_routes'?'':'約'}${travel}分</span>`:''}${s.overnight?'<span class="info-pill strong-pill">宿泊向け</span>':`<span class="info-pill">滞在 約${Math.round((s.stay_minutes_seed||120)/60*10)/10}時間</span>`}${s.planning_profile?.reservation_expected?'<span class="info-pill">予約推奨</span>':''}<span class="info-pill">${audienceIcon(selectedAudience)} ${audienceLabel()} ${aud}</span>${selectedAudience==='family'?`<span class="info-pill">乳幼児 ${s.experience_seed?.baby_fit??'-'}</span>`:''}</div>${imageCredit(s.hero_image)}</div><div class="dialog-body">${spotAvailabilityNotice(s)}${bestForHtml}<section class="audience-detail"><p class="eyebrow">FOR ${selectedAudience.toUpperCase()}</p><h3>${selectedAudience==='family'?'子どもと行くなら':selectedAudience==='partner'?'ふたりで行くなら':selectedAudience==='solo'?'ひとりで行くなら':selectedAudience==='dog'?'わんこと行くなら':'友だちと行くなら'}</h3><div class="audience-insight-chips">${insights.map(x=>`<span>${x}</span>`).join('')||'<span>気分との相性を重視</span>'}</div></section>${petSupportHtml(s)}${visitorSupportHtml(s)}${performanceSectionHtml(s)}${eventSectionHtml(s)}<h3>この場所に合う気分・楽しみ方</h3><div class="vibe-bars">${ranked.map(([k,v])=>`<div class="vibe-bar"><span>${vibeEmoji(k)} ${vibeLabel(k).replace('したい','').replace('行きたい','').replace('楽しみたい','')}</span><span class="bar-track"><span class="bar-fill" style="display:block;width:${v}%"></span></span><strong>${v}</strong></div>`).join('')}</div><div class="fact-box"><h4>行く前に確認</h4><p><strong>営業時間：</strong>${d.opening_hours_text||'要確認'}</p><p><strong>料金：</strong>${d.price_summary||'要確認'}</p><p><strong>予約：</strong>${d.reservation_summary||'要確認'}</p>${selectedAudience==='family'&&d.age_note?`<p><strong>子ども：</strong>${d.age_note}</p>`:''}${d.temporary_note?`<p><strong>臨時情報：</strong>${d.temporary_note}</p>`:''}<p class="freshness">最終確認: ${d.checked_at||'未記録'} ※最新情報は公式サイトで再確認してください。</p></div>${socialSection(s)}${heroAuditSection(s)}${window.KibunAffiliate?.render?.(s)||''}<div class="fact-box"><h4>アクセス</h4><p>${s.address}</p><a class="official-link" href="${s.official_url}" target="_blank" rel="noopener">${String(s.official_url||'').includes('instagram.com/popular/')?'Instagramの投稿を見る →':String(s.official_url||'').includes('instagram.com')?'公式Instagramを見る →':String(s.official_url||'').includes('x.com')?'公式Xを見る →':'公式サイトを見る →'}</a></div></div>`;dialog.showModal();const official=dialog.querySelector('.official-link');official?.addEventListener('click',()=>{trackEvent('external_link_click',{spot_id:s.spot_id,spot_name:s.name,link_type:'official'});trackEvent('spot_outbound_click',{spot_id:s.spot_id,spot_name:s.name,link_type:'official'});},{once:true});dialog.querySelector('[data-instagram-search]')?.addEventListener('click',()=>trackEvent('external_link_click',{spot_id:s.spot_id,spot_name:s.name,link_type:'instagram_search'}),{once:true});dialog.querySelector('[data-instagram-search-fallback]')?.addEventListener('click',()=>trackEvent('external_link_click',{spot_id:s.spot_id,spot_name:s.name,link_type:'instagram_search_fallback'}),{once:true});dialog.querySelectorAll('.affiliate-link,.affiliate-box a[href*="px.a8.net"]').forEach((a,i)=>a.addEventListener('click',()=>{const provider=a.dataset.provider||a.closest('.affiliate-raw')?.dataset.provider||'a8';trackEvent('affiliate_click',{spot_id:s.spot_id,spot_name:s.name,affiliate_index:Number(a.dataset.affiliateIndex||i),provider});trackEvent('spot_outbound_click',{spot_id:s.spot_id,spot_name:s.name,link_type:'affiliate',provider});},{once:true}));requestAnimationFrame(()=>{processInstagramEmbeds();enhancePlacePhotos(dialog);loadHeroAudit(s);});}
function toggleFavorite(id){favorites.has(id)?favorites.delete(id):favorites.add(id);localStorage.setItem('kibun-favorites',JSON.stringify([...favorites]));if($('favoriteCount'))$('favoriteCount').textContent=favorites.size;if(lastResult&&!resultsSection.hidden){const y=scrollY;resultsGrid.innerHTML=(lastResult.plans||[]).map(planCard).join('');wirePlanActions();scrollTo(0,y);}}

function installMobileBottomNav(){const nav=$('mobileBottomNav');if(!nav)return;const params=new URLSearchParams(location.search);if(params.get('heroAudit')==='1'){document.body.classList.add('hero-audit-mode');nav.hidden=true;return;}nav.querySelectorAll('[data-bottom-nav]').forEach(a=>a.addEventListener('click',()=>trackEvent('bottom_nav_click',{destination:a.dataset.bottomNav||'unknown'})));$('bottomBrowseBtn')?.addEventListener('click',openBrowse);}
function openInitialDeepLink(params){if(params.get('browse')==='1'){setTimeout(openBrowse,80);return;}const spotId=params.get('spot'),planId=params.get('plan');if(spotId&&findSpot(spotId)){setTimeout(()=>openSpot(spotId,'magazine'),80);return;}if(planId&&typeof curatedPlanPreview==='function'){const p=curatedPlanPreview(seed,planId);if(p){selectedAudience=p.audience||selectedAudience;renderAudience();updateAudienceUi();setTimeout(()=>openPlan(p),80);}}}

function guideReturnUrlForSpot(){
  if(!location.pathname.startsWith('/spots/')||!document.referrer)return '';
  try{
    const ref=new URL(document.referrer,location.href);
    return ref.origin===location.origin&&ref.pathname.startsWith('/guide/')?ref.href:'';
  }catch(_){return '';}
}
function closeSpotDialog(){
  const returnUrl=guideReturnUrlForSpot();
  if(returnUrl){
    trackEvent('spot_close_return',{destination:'guide'});
    if(history.length>1)history.back();
    else location.assign(returnUrl);
    return;
  }
  dialog.close();
}

$('clearVibes').addEventListener('click',()=>{clearAcquisitionScope('clear_vibes');selectedVibes=[];renderVibes()});recommendBtn.addEventListener('click',renderRecommendations);$('mobileRecommendBtn')?.addEventListener('click',renderRecommendations);$('locationBtn').addEventListener('click',useCurrentLocation);$('locationSearchBtn').addEventListener('click',searchOrigin);$('locationQuery').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();searchOrigin();}});$('clearOriginBtn').addEventListener('click',clearOrigin);$('editBtn').addEventListener('click',()=>{clearAcquisitionScope('edit_conditions');updateSelectionUi();document.querySelector('.hero').scrollIntoView({behavior:'smooth'});});$('dialogClose').addEventListener('click',closeSpotDialog);dialog.addEventListener('click',e=>{if(e.target===dialog)closeSpotDialog();});dialog.addEventListener('cancel',e=>{if(!guideReturnUrlForSpot())return;e.preventDefault();closeSpotDialog();});$('planDialogClose')?.addEventListener('click',()=>planDialog.close());planDialog?.addEventListener('click',e=>{if(e.target===planDialog)planDialog.close()});$('browseBtn').addEventListener('click',openBrowse);$('browseClose').addEventListener('click',()=>browseDialog.close());browseDialog.addEventListener('click',e=>{if(e.target===browseDialog)browseDialog.close()});$('browseSearch').addEventListener('input',renderBrowseGrid);$('experienceBrowseBtn')?.addEventListener('click',()=>{openBrowse();browseCategory='experience';renderBrowseFilters();renderBrowseGrid();});$('favoritesBtn')?.addEventListener('click',()=>alert(favorites.size?`お気に入り ${favorites.size}件\n${[...favorites].map(id=>'・'+findSpot(id)?.name).join('\n')}`:'まだお気に入りはありません。'));document.querySelectorAll('.collection-card').forEach(btn=>btn.addEventListener('click',()=>{selectedVibes=btn.dataset.vibes.split(',').slice(0,3);renderVibes();document.querySelector('.hero').scrollIntoView({behavior:'smooth'});}));if($('favoriteCount'))$('favoriteCount').textContent=favorites.size;const weatherControl=$('weatherSelect');
if(weatherControl?.querySelector('option[value="hot"]')?.defaultSelected){weatherControl.querySelector('option[value="hot"]').defaultSelected=false;weatherControl.querySelector('option[value="any"]').defaultSelected=true;weatherControl.value='any';}
weatherControl?.addEventListener('change',renderVibes);
const initialParams=new URLSearchParams(location.search),hasAcquisitionPreset=applyAcquisitionPreset(initialParams);installKibunStartTracking();renderAudience();updateAudienceUi();renderVibes();renderEditorial();renderExperienceFeatures();renderPerformancePreview();renderTrending();enhancePlacePhotos($('magazinePreview'));installMobileBottomNav();installHeroAuditDock();const sharedRendered=renderSharedCandidates(initialParams);if(!sharedRendered)openInitialDeepLink(initialParams);const initialRegion=initialParams.get('region'),initialCategory=initialParams.get('category');if(!hasAcquisitionPreset&&!sharedRendered&&(BROWSE_REGIONS.some(([k])=>k===initialRegion)||BROWSE_CATEGORIES.some(([k])=>k===initialCategory))){browseRegion=BROWSE_REGIONS.some(([k])=>k===initialRegion)?initialRegion:'all';browseCategory=BROWSE_CATEGORIES.some(([k])=>k===initialCategory)?initialCategory:'all';renderBrowseFilters();renderBrowseGrid();browseDialog.showModal();trackEvent('seo_guide_open',{region:browseRegion,category:browseCategory,source:initialParams.get('source')||'url'});}if(hasAcquisitionPreset&&!sharedRendered&&initialParams.get('autostart')==='1'&&selectedVibes.length)setTimeout(()=>renderRecommendations(),120);


;/* v20.19.6 trust footer upgrade for home-derived SEO spot pages */
(function kibunTrustFooterUpgrade(){
  const footer=document.querySelector('.footer');
  if(!footer||footer.querySelector('.footer-trust-grid'))return;
  footer.classList.add('site-trust-footer','shell');
  footer.innerHTML=`<div class="footer-brand-block"><a class="brand footer-brand" href="/"><span class="brand-dot"></span>Kibun Trip</a><p>場所を探す前に、今日はどんな一日にしたいか。<br>気分から見つける、おでかけ提案。</p><a class="footer-email" href="mailto:hello@kibuntrip.com">hello@kibuntrip.com</a></div><div class="footer-trust-grid"><div><strong>探す</strong><a href="/spots/">スポット一覧</a><a href="/guide/">地域・テーマ別ガイド</a><a href="/whats-on/">今日・近日の体験</a><a href="/magazine/">記事</a><a href="/plans/">プラン</a></div><div><strong>Kibun</strong><a href="/about.html">Kibunについて</a><a href="/advertising.html">広告・アフィリエイトについて</a></div><div><strong>ポリシー</strong><a href="/privacy.html">プライバシーポリシー</a><a href="/terms.html">利用規約・免責</a><a href="/contact.html">お問い合わせ</a></div><div><strong>公式SNS</strong><a href="https://www.instagram.com/kibuntrip/" target="_blank" rel="me noopener noreferrer">Instagram ↗</a><a href="https://www.threads.net/@kibuntrip" target="_blank" rel="me noopener noreferrer">Threads ↗</a><a href="https://x.com/kibuntrip" target="_blank" rel="me noopener noreferrer">X ↗</a></div></div><div class="footer-bottom"><small>概算位置データ: <a href="https://github.com/geolonia/japanese-addresses-v2" target="_blank" rel="noopener">Geolonia Japanese Addresses v2</a> · CC BY 4.0</small><small>© 2026 Kibun Trip</small></div>`;
})();


// JST day rollover: refresh time-sensitive lists, including a browse dialog left open overnight.
let visibleSpotDay=localIsoDate();
function refreshSpotVisibility(){
  const day=localIsoDate();if(day===visibleSpotDay)return;
  visibleSpotDay=day;renderVibes();renderEditorial();renderExperienceFeatures();renderTrending();renderPerformancePreview();
  if(browseDialog?.open)renderBrowseGrid();
}
document.addEventListener('visibilitychange',refreshSpotVisibility);
window.setInterval(refreshSpotVisibility,60000);
