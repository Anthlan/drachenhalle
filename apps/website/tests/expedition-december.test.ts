import {test} from 'node:test';
import assert from 'node:assert/strict';
import data from '../src/data/expedition-2026-12-05.json' with {type:'json'};
import {analyzeExpedition} from '../src/scripts/expedition-analysis.ts';
import {readFile} from 'node:fs/promises';
import {marked} from 'marked';
import {prepareShareAnalysis} from '../src/scripts/share-analysis.mjs';

test('December video covers continuous ranks but explicitly excludes completeness below 10,000',()=>{
 assert.equal(data.players.length,668);
 assert.deepEqual(data.players.map(p=>p.rank),Array.from({length:668},(_,i)=>i+1));
 assert.ok(data.players.every((p,i)=>Number.isInteger(p.points)&&p.player.trim()&&(!i||p.points<=data.players[i-1].points)));
 assert.equal(data.players.at(-1)?.points,6930);
 assert.equal(data.capture.completeFrom,10000);
 assert.ok(data.players.at(-1)!.points<data.capture.completeFrom);
 assert.equal(new Set(data.players.map(p=>[p.server,p.tag,p.player].join(':'))).size,668);
});
test('December baseline separates outside servers and uses only current membership',()=>{
 const a=analyzeExpedition(data.players.filter(p=>p.points>=10000),data.alliances);
 assert.equal(a.count,659);assert.equal(a.points,463605208);
 assert.equal(a.servers.find(s=>s.server===105)?.count,233);
 assert.equal(a.servers.find(s=>s.server===105)?.points,151268776);
 assert.equal(a.servers.find(s=>s.server===110)?.count,423);
 assert.equal(a.servers.find(s=>s.server===110)?.points,312261832);
 assert.equal(a.servers.find(s=>s.server===108)?.count,2);
 assert.equal(a.servers.find(s=>s.server===103)?.count,1);
 assert.equal(data.alliances.length,13);
 const die=a.alliances.find(a=>a.tag==='DIE'&&a.server===105)!;
 assert.equal(die.count,28);assert.equal(die.points,9099718);assert.equal(die.participation,.28);
 assert.equal(a.alliances.find(a=>a.tag==='BOD')?.members,null);
 assert.equal(a.alliances.find(a=>a.tag==='SouL')?.members,null);
 assert.equal(data.players.find(p=>p.rank===11)?.player,'Злюша');
 assert.equal(data.players.find(p=>p.rank===186)?.player,'시간의끝');
});
test('December reduced sharing marks tailored DIE commentary and keeps public methodology',async()=>{
 const text=await readFile(new URL('../../../content/Drachenwissen/Analysen/de/2026_12_05_Expeditionswahnsinn.md',import.meta.url),'utf8');
 const html=prepareShareAnalysis(marked.parse(text));
 assert.match(html,/<div data-alliance-only><h2>Unsere Allianz DIE<\/h2>/);
 const publicHtml=html.replace(/<div data-alliance-only>[\s\S]*?<\/div>/g,'');
 assert.ok(!publicHtml.includes('9.099.718'));
 assert.ok(publicHtml.includes('Datengrundlage'));
 assert.ok(publicHtml.includes('6.930'));
});

