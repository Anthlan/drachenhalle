import {test} from 'node:test';
import assert from 'node:assert/strict';
import {comparisonFloor,compareSnapshots,compareValues,clampComparisonMinimum} from '../src/scripts/expedition-comparison.ts';
import type {ComparisonSnapshot} from '../src/scripts/expedition-comparison.ts';
import october from '../src/data/expedition-2026-10-24.json' with {type:'json'};
import december from '../src/data/expedition-2026-12-05.json' with {type:'json'};
import {readFile} from 'node:fs/promises';
import {stripTypeScriptTypes} from 'node:module';
import {runInNewContext} from 'node:vm';

const snapshot=(id:string,data:typeof december|typeof october,server:number,floor:number|null):ComparisonSnapshot=>({
 id,date:id,label:id,phase:'post-conquest',phaseLabel:'Direkt nach der Eroberung',opponentServer:server,completeFrom:floor,note:'',membership:'',
 players:data.players.map(p=>[p.server,p.tag,p.points]),
 alliances:[...new Map([...data.players.map(p=>({server:p.server,tag:p.tag,name:p.alliance,members:null})),...data.alliances.map(a=>({server:a.server,tag:a.tag,name:a.alliance,members:a.members}))].map(a=>[`${a.server}:${a.tag}`,a])).values()],
});
const a=snapshot('october',october,109,1000),b=snapshot('december',december,110,10000);
test('comparison uses the shared complete threshold and preserves server identity',()=>{
 assert.equal(comparisonFloor(a,b),10000);
 const c=compareSnapshots(a,b,10000);
 assert.equal(c.reliable,true);
 assert.equal(c.left.servers.get(105)?.count,241);
 assert.equal(c.right.servers.get(105)?.count,233);
 assert.equal(c.left.servers.get(105)?.points,343643437);
 assert.equal(c.right.servers.get(105)?.points,151268776);
 assert.equal(c.right.servers.get(109),undefined);
 assert.equal(c.left.servers.get(110),undefined);
 assert.equal(c.right.servers.get(108)?.count,2);
 assert.equal(compareValues(c.left.servers.get(109)?.points,c.right.servers.get(109)?.points,c.reliable),null);
 assert.equal(compareValues(343643437,151268776,c.reliable)?.absolute,-192374661);
});
test('incomplete thresholds and unverified later rankings suppress changes',()=>{
 const partial=compareSnapshots(a,b,1000);
 assert.equal(partial.reliable,false);
 assert.equal(compareValues(1,2,partial.reliable),null);
 const after={...a,id:'after',phase:'after-gathering',completeFrom:null};
 for(const min of [1000,10000,50000,1000000])assert.equal(compareSnapshots(after,b,min).reliable,false);
 assert.equal(compareSnapshots(after,b,10000).differentPhases,true);
 assert.equal(compareSnapshots({...a,phase:'unknown'},b,10000).differentPhases,true);
});
test('alliance identity includes server, missing data stays null and each membership denominator is retained',()=>{
 const c=compareSnapshots(a,b,10000);
 const die=c.alliances.find(row=>row.key==='105:DIE')!;
 assert.equal(die.left?.members,70);assert.equal(die.right?.members,100);
 assert.equal(die.right?.coverage,.28);
 assert.equal(c.alliances.find(row=>row.key==='105:BOD')?.right?.coverage,null);
 assert.equal(compareValues(null,.28,true),null);
 const renamed={...b,alliances:b.alliances.map(x=>x.tag==='DIE'?{...x,name:'Renamed'}:x)};
 assert.equal(compareSnapshots(a,renamed,10000).alliances.find(row=>row.key==='105:DIE')?.right?.name,'Renamed');
 const foreign={...b,alliances:[...b.alliances,{server:110,tag:'DIE',name:'Unrelated',members:1}]};
 assert.equal(compareSnapshots(a,foreign,10000).alliances.find(row=>row.key==='110:DIE')?.left,null);
});
test('empty samples have no median and changes never divide by zero',()=>{
 const c=compareSnapshots(a,b,1000000);
 assert.equal(c.right.alliances.get('105:CFL')?.median,null);
 assert.deepEqual(compareValues(0,5,true),{absolute:5,relative:null});
 assert.equal(compareValues(null,0,true),null);
 for(const [input,expected]of [[-1,1000],[1000500,1000000],[25490,25000],[NaN,1000]])assert.equal(clampComparisonMinimum(input),expected);
});
test('comparison UI preserves reduced sharing, swaps, clamps and recalculates both snapshots',async()=>{
 const source=(await readFile(new URL('../src/scripts/expedition-comparison-ui.ts',import.meta.url),'utf8')).replace(/^import .*;\r?\n/gm,'');
 const nodes=new Map();
 const node=(key:string)=>{if(!nodes.has(key))nodes.set(key,{value:'',textContent:'',innerHTML:'',open:false,setAttribute(){},addEventListener(){}});return nodes.get(key);};
 node('#expedition-comparison-data').textContent=JSON.stringify({snapshots:[a,b],left:a.id,right:b.id});
 node('#compare-metric').value='points';node('#compare-server').value='105';
 const button={dataset:{shareUrl:'/drachenhalle/auswertungen/expeditionswahnsinn/2026-12-05/?min=50000'}};
 const location={href:'https://example.test/drachenhalle/ru/auswertungen/expeditionswahnsinn/?view=content&compareA=unknown&compareMin=1000',search:'?view=content&compareA=unknown&compareMin=1000'};
 const document={documentElement:{lang:'ru'},querySelector:node,querySelectorAll:(selector:string)=>selector==='[data-share-page]'?[button]:[]};
 runInNewContext(stripTypeScriptTypes(source,{mode:'strip'}),{document,window:{addEventListener(){}},location,history:{replaceState(_a,_b,url){location.href=String(url);location.search=url.search;}},URL,URLSearchParams,t:(s:string)=>s,clampComparisonMinimum,comparisonFloor,compareSnapshots,compareValues});
 assert.equal(node('#compare-a').value,a.id);
 assert.ok(node('#compare-status').innerHTML.includes('Differenzen werden deshalb ausgeblendet'));
 node('#compare-min').value='10000';node('#compare-min').oninput();
 assert.ok(node('#compare-status').innerHTML.includes('Beide Aufnahmen'));
 assert.ok(location.search.includes('view=content'));
 assert.ok(button.dataset.shareUrl.includes('compareMin=10000'));
 assert.ok(button.dataset.shareUrl.includes('min=50000'));
 node('#compare-swap').onclick();assert.equal(node('#compare-a').value,b.id);
 node('#compare-metric').value='coverage';node('#compare-metric').onchange();
 assert.ok(node('#compare-alliances').innerHTML.includes('Mitgliederstand fehlt'));
 for(const min of [1000,1000000]){node('#compare-min').value=String(min);node('#compare-min').oninput();assert.ok(!node('#compare-home').innerHTML.includes('NaN'));}
});
