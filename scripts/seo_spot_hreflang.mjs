#!/usr/bin/env node
// Normalize only the head metadata and fallback copies, without regenerating spot bodies.
// Indexed Japanese / English pairs get reciprocal links, with Japanese as x-default.
// Japanese-only spots do not advertise a non-indexable English page as an alternate.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const SITE='https://kibuntrip.com';
const alternateTag=/<link\b(?=[^>]*\brel\s*=\s*["']alternate["'])(?=[^>]*\bhreflang\s*=)[^>]*>/gi;
function attr(tag,name){return tag.match(new RegExp(`\\b${name}\\s*=\\s*(["'])(.*?)\\1`,'i'))?.[2]??null}
function headOf(html){const end=html.search(/<\/head\s*>/i);if(end<0)throw Error('Missing HTML head');return html.slice(0,end)}
function canonical(html){const tags=headOf(html).match(/<link\b[^>]*>/gi)||[];return tags.find(t=>attr(t,'rel')==='canonical')&&attr(tags.find(t=>attr(t,'rel')==='canonical'),'href')}
function isIndexable(html){const tag=(headOf(html).match(/<meta\b[^>]*>/gi)||[]).find(t=>attr(t,'name')?.toLowerCase()==='robots');return !!tag&&!/\bnoindex\b/i.test(attr(tag,'content')??'')}
export function spotAlternates(jp,en,englishIndexable) {
 return englishIndexable?`<link rel="alternate" hreflang="ja" href="${jp}"><link rel="alternate" hreflang="en" href="${en}"><link rel="alternate" hreflang="x-default" href="${jp}">`:'';
}
export function withAlternates(html,jp,en,englishIndexable) {
 const head=headOf(html),body=html.slice(head.length);
 const tags=spotAlternates(jp,en,englishIndexable);
 const key=t=>attr(t,'hreflang')+' '+attr(t,'href');
 const existing=(head.match(alternateTag)||[]).map(key).sort();
 const expected=(tags.match(alternateTag)||[]).map(key).sort();
 if(JSON.stringify(existing)===JSON.stringify(expected))return html;
 // Put the locale cluster where the first old tag lived. If it was absent, append to the head.
 let emitted=false;
 const replaced=head.replace(alternateTag,()=>{if(emitted)return '';emitted=true;return tags});
 return replaced+(emitted?'':tags)+body;
}
export function syncSpotHreflang({checkOnly=false}={}){
 const routes=JSON.parse(fs.readFileSync(path.join(ROOT,'spots/routes.json'),'utf8')).routes;
 const sitemap=fs.readFileSync(path.join(ROOT,'sitemap.xml'),'utf8');
 const sitemapUrls=new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]));
 const stats={spots:routes.length,indexableEnglish:0,nonIndexableEnglish:0,jpFilesChanged:0,enFilesChanged:0,fallbackFilesChanged:0,hubFilesChanged:0,errors:[]};
 const read=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
 function set(f,html,key){if(read(f)===html)return;stats[key]++;if(checkOnly)stats.errors.push(f);else fs.writeFileSync(path.join(ROOT,f),html);}
 for(const r of routes){
  const jp=r.url,en=SITE+'/en/spots/'+encodeURIComponent(r.slug)+'/',jpFile='spots/'+r.slug+'/index.html',enFile='en/spots/'+r.slug+'/index.html';
  const ja=read(jpFile),english=read(enFile),indexable=isIndexable(english);
  if(canonical(ja)!==jp||canonical(english)!==en||!isIndexable(ja))throw Error('Unexpected canonical or robots state: '+r.slug);
  if(!sitemapUrls.has(jp)||sitemapUrls.has(en)!==indexable)throw Error('Sitemap/indexability mismatch: '+r.slug);
  if(indexable){stats.indexableEnglish++;set(enFile,withAlternates(english,jp,en,true),'enFilesChanged')}
  else stats.nonIndexableEnglish++;
  const nextJa=withAlternates(ja,jp,en,indexable).replace(/\n{2,}$/,'\n');
  set(jpFile,nextJa,'jpFilesChanged');
  // Nested canonical HTML is authoritative for both hosts. The only existing drift
  // in fallback copies was old JS version strings and trailing line breaks.
  set(r.fallback_file,nextJa,'fallbackFilesChanged');
 }
 const jp=SITE+'/spots/',en=SITE+'/en/spots/',jaHub='spots/index.html',enHub='en/spots/index.html';
 const jaHtml=read(jaHub),enHtml=read(enHub);
 if(canonical(jaHtml)!==jp||canonical(enHtml)!==en||!isIndexable(jaHtml)||!isIndexable(enHtml))throw Error('Unexpected directory indexing state');
 const nextHub=withAlternates(jaHtml,jp,en,true);
 set(jaHub,nextHub,'hubFilesChanged');set('spots-index.html',nextHub,'hubFilesChanged');set(enHub,withAlternates(enHtml,jp,en,true),'hubFilesChanged');
 return stats;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const checkOnly=process.argv.includes('--check');const s=syncSpotHreflang({checkOnly});
 console.log(JSON.stringify({...s,errors:s.errors.slice(0,12)},null,2));
 if(s.errors.length)process.exitCode=1;
}
