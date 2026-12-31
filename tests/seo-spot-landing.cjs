const fs=require('node:fs'),assert=require('node:assert/strict');
const seed=JSON.parse(fs.readFileSync('seed.json')).spots;
const routes=JSON.parse(fs.readFileSync('spots/routes.json')).routes;
const sitemap=fs.readFileSync('sitemap.xml','utf8'),redirects=fs.readFileSync('_redirects','utf8');
const jpHub=fs.readFileSync('spots/index.html','utf8'),enHub=fs.readFileSync('en/spots/index.html','utf8');
assert.equal(routes.length,seed.length);
let count=0,enCount=0;
for(const r of routes){
 const page=fs.readFileSync('spots/'+r.slug+'/index.html','utf8');
 if(!page.includes('id="spot-landing"'))continue;
 count++;
 assert.equal((page.match(/<h1>/g)||[]).length,1,r.slug);
 assert.ok(!page.includes('kibun-seo-boot'),r.slug);
 assert.ok(page.includes('href="'+r.url+'"'),r.slug);
 assert.ok(page.includes('G-M99DNGD18F'),r.slug);
 assert.ok(page.includes('rel="nofollow" href="/?spot='+r.spot_id),r.slug);
 assert.equal(fs.readFileSync(r.fallback_file,'utf8'),page,r.slug);
 assert.ok(redirects.includes('/spots/'+r.slug+'/ /'+r.fallback_file+' 200'),r.slug);
 assert.ok(sitemap.includes('<loc>'+r.url+'</loc>'),r.slug);
 assert.ok(jpHub.includes('href="/spots/'+r.slug+'/"'),r.slug);
 if(page.includes('<img'))assert.ok(page.includes('実際の施設の写真ではありません'),r.slug);
 const en=fs.readFileSync('en/spots/'+r.slug+'/index.html','utf8');
 if(en.includes('id="spot-landing"')){
  enCount++;
  assert.ok(enHub.includes('href="/en/spots/'+r.slug+'/"'));
  assert.ok(sitemap.includes('<loc>https://kibuntrip.com/en/spots/'+r.slug+'/</loc>'));
  assert.ok(!en.includes('Scheduled to open'));
  assert.ok(en.includes('Official website'));
 }
}
assert.equal(count,12);assert.equal(enCount,3);
for(const f of ['app.js','en/app.js','whats-on/app.js','en/whats-on/app.js'])assert.ok(!/href="[^"]*\?spot=[^"]*source=whats_on/.test(fs.readFileSync(f,'utf8')),f);
console.log('Dedicated SEO landing pages: '+count+' JA, '+enCount+' EN; '+routes.length+' catalog routes, canonical and fallback parity');
