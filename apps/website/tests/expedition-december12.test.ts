import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {marked} from 'marked';
import data from '../src/data/expedition-2026-12-12.json' with {type:'json'};
import previous from '../src/data/expedition-2026-12-05.json' with {type:'json'};
import {analyzeExpedition} from '../src/scripts/expedition-analysis.ts';
import {prepareShareAnalysis} from '../src/scripts/share-analysis.mjs';

test('12 December video covers every rank and the 1,000 point baseline',()=>{
 assert.deepEqual(data.players.map(p=>p.rank),Array.from({length:745},(_,i)=>i+1));
 assert.ok(data.players.every((p,i)=>Number.isInteger(p.points)&&p.player.trim()&&(!i||p.points<=data.players[i-1].points)));
 assert.equal(data.capture.phase,'post-conquest');assert.equal(data.capture.completeFrom,1000);
 assert.equal(data.players.at(-1)?.points,60);
 assert.equal(data.players.find(p=>p.rank===16)?.points,2010662);
 assert.equal(data.players.find(p=>p.rank===16)?.player,'Злюша');
 assert.equal(data.players.find(p=>p.rank===386)?.player,'Джекис');
 assert.equal(data.players.find(p=>p.rank===630)?.server,110);
 assert.equal(data.players.find(p=>p.rank===697)?.server,110);
});

test('12 December separates servers and retains distinct uppercase and lowercase alliances',()=>{
 const a=analyzeExpedition(data.players.filter(p=>p.points>=1000),data.alliances);
 assert.equal(a.count,714);assert.equal(a.points,448607178);
 assert.equal(a.servers.find(s=>s.server===105)?.count,172);
 assert.equal(a.servers.find(s=>s.server===105)?.points,83438499);
 assert.equal(a.servers.find(s=>s.server===106)?.count,532);
 assert.equal(a.servers.find(s=>s.server===106)?.points,365023110);
 assert.equal(data.alliances.filter(a=>a.server===105).length,15);
 assert.equal(data.alliances.filter(a=>a.server===106).length,14);
 const die=a.alliances.find(a=>a.server===105&&a.tag==='DIE')!;
 assert.equal(die.count,10);assert.equal(die.points,2291669);assert.equal(die.participation,.1);
 assert.ok(a.alliances.some(a=>a.tag==='XXXL'));assert.ok(a.alliances.some(a=>a.tag==='xxxl'));
 assert.ok(data.alliances.every(a=>a.members>0&&a.members<=a.capacity));
});

test('weekly observation uses the same complete 10,000 point threshold',()=>{
 const old=analyzeExpedition(previous.players.filter(p=>p.points>=10000),previous.alliances);
 const now=analyzeExpedition(data.players.filter(p=>p.points>=10000),data.alliances);
 assert.equal(old.servers.find(s=>s.server===105)?.count,233);
 assert.equal(now.servers.find(s=>s.server===105)?.count,150);
 assert.equal(now.servers.find(s=>s.server===105)?.points,83355518);
 assert.equal(now.count,677);
});

test('new translated observations align and alliance-only prose is excluded from reduced sharing',async()=>{
 const root=new URL('../../../content/Drachenwissen/Analysen/',import.meta.url);
 const german=await readFile(new URL('de/2026_12_12_Expeditionswahnsinn.md',root),'utf8');
 const structure=(text:string)=>marked.lexer(text).filter(t=>t.type!=='space').map(t=>t.type);
 for(const lang of ['en','fr','ru','pt'])assert.deepEqual(structure(await readFile(new URL(lang+'/2026_12_12_Expeditionswahnsinn.md',root),'utf8')),structure(german));
 const html=prepareShareAnalysis(marked.parse(german));
 assert.match(html,/data-alliance-only/);
 assert.match(html,/<h2>Datengrundlage<\/h2>/);
});
