import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {marked} from 'marked';
import data from '../src/data/expedition-2026-12-19.json' with {type:'json'};
import previous from '../src/data/expedition-2026-12-12.json' with {type:'json'};
import {analyzeExpedition} from '../src/scripts/expedition-analysis.ts';
import {compareSnapshots,comparisonFloor} from '../src/scripts/expedition-comparison.ts';
import type {ComparisonSnapshot} from '../src/scripts/expedition-comparison.ts';
import {prepareShareAnalysis} from '../src/scripts/share-analysis.mjs';

test('19 December covers continuous ranks and preserves values obscured by notifications',()=>{
 assert.deepEqual(data.players.map(p=>p.rank),Array.from({length:738},(_,i)=>i+1));
 assert.ok(data.players.every((p,i)=>Number.isInteger(p.points)&&p.player.trim()&&(!i||p.points<=data.players[i-1].points)));
 assert.equal(data.players.at(-1)?.points,10);assert.equal(data.capture.completeFrom,1000);
 assert.equal(new Set(data.players.map(p=>[p.server,p.tag,p.player].join(':'))).size,738);
 assert.equal(data.players[2].points,11680516);assert.equal(data.players[3].player,'Злюша');
 assert.deepEqual(data.players.slice(273,277).map(p=>p.points),[1185298,1183742,1177200,1174637]);
 assert.equal(data.players[276].player,'AlexKing666');
});

test('19 December keeps the confirmed defense result separate from leaderboard totals',()=>{
 assert.equal(data.capture.phase,'post-defense');
 assert.deepEqual([data.capture.outcome.winnerServer,data.capture.outcome.defenderServer,data.capture.outcome.attackerServer],[105,105,108]);
 const a=analyzeExpedition(data.players.filter(p=>p.points>=1000),data.alliances);
 assert.equal(a.count,698);assert.equal(a.points,753697969);
 assert.equal(a.servers.find(s=>s.server===105)?.count,250);
 assert.equal(a.servers.find(s=>s.server===105)?.points,257618629);
 assert.equal(a.servers.find(s=>s.server===108)?.count,446);
 assert.equal(a.servers.find(s=>s.server===108)?.points,496070770);
 assert.equal(a.servers.find(s=>s.server===106)?.points,4320);
 assert.equal(a.servers.find(s=>s.server===110)?.points,4250);
 assert.equal(data.alliances.filter(a=>a.server===105).length,20);
 assert.equal(data.alliances.filter(a=>a.server===108).length,20);
 const die=a.alliances.find(a=>a.server===105&&a.tag==='DIE')!;
 assert.equal(die.count,16);assert.equal(die.points,12468670);assert.equal(die.members,98);assert.equal(die.participation,16/98);
});

test('weekly comparison retains different battle contexts, current denominators and outside servers',()=>{
 const snapshot=(date:string,d:typeof previous|typeof data,opponentServer:number):ComparisonSnapshot=>({id:date,date,label:date,phase:d.capture.phase,phaseLabel:'',note:'',membership:'',opponentServer,completeFrom:d.capture.completeFrom,players:d.players.map(p=>[p.server,p.tag,p.points]),alliances:d.alliances.map(a=>({server:a.server,tag:a.tag,name:a.alliance,members:a.members}))});
 const a=snapshot('2026-12-12',previous,106),b=snapshot('2026-12-19',data,108);
 assert.equal(comparisonFloor(a,b),1000);
 const c=compareSnapshots(a,b,1000);assert.equal(c.reliable,true);assert.equal(c.differentPhases,true);
 assert.equal(c.left.servers.get(105)?.count,172);assert.equal(c.right.servers.get(105)?.count,250);
 assert.equal(c.left.servers.get(108),undefined);assert.equal(c.right.servers.get(106)?.count,1);
 assert.equal(c.left.alliances.get('105:DIE')?.members,100);assert.equal(c.right.alliances.get('105:DIE')?.members,98);
});

test('new translated observations align and reduced sharing excludes alliance-specific prose',async()=>{
 const root=new URL('../../../content/Drachenwissen/Analysen/',import.meta.url);
 const german=await readFile(new URL('de/2026_12_19_Expeditionswahnsinn.md',root),'utf8');
 const structure=(text:string)=>marked.lexer(text).filter(t=>t.type!=='space').map(t=>t.type);
 for(const lang of ['en','fr','ru','pt'])assert.deepEqual(structure(await readFile(new URL(lang+'/2026_12_19_Expeditionswahnsinn.md',root),'utf8')),structure(german));
 const html=prepareShareAnalysis(marked.parse(german));assert.match(html,/data-alliance-only/);assert.match(html,/<h2>Datengrundlage<\/h2>/);
});
