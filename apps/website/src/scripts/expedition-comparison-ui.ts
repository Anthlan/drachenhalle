import {translateClient as t} from '../i18n/client';
import {clampComparisonMinimum,comparisonFloor,compareSnapshots,compareValues} from './expedition-comparison';
import type {ComparisonSnapshot,ComparisonMetric} from './expedition-comparison';

const payload=document.querySelector('#expedition-comparison-data');
if(payload){
 const data=JSON.parse(payload.textContent!) as {snapshots:ComparisonSnapshot[];left:string;right:string};
 const $=<T extends HTMLElement=HTMLElement>(id:string)=>document.querySelector<T>('#compare-'+id)!;
 const left=$<HTMLSelectElement>('a'),right=$<HTMLSelectElement>('b');
 const range=$<HTMLInputElement>('min'),input=$<HTMLInputElement>('min-number');
 const metric=$<HTMLSelectElement>('metric'),server=$<HTMLSelectElement>('server'),search=$<HTMLInputElement>('search');
 const panel=document.querySelector<HTMLDetailsElement>('#eventvergleich')!;
 const params=new URLSearchParams(location.search);
 const find=(id:string)=>data.snapshots.find(s=>s.id===id);
 left.value=find(params.get('compareA')||'')?.id||data.left;
 right.value=find(params.get('compareB')||'')?.id||data.right;
 let minimum=clampComparisonMinimum(params.has('compareMin')?Number(params.get('compareMin')):comparisonFloor(find(left.value)!,find(right.value)!));
 const esc=(v:string)=>v.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const num=(v:number|null|undefined)=>v==null?'—':v.toLocaleString(document.documentElement.lang||'de',{maximumFractionDigits:1});
 const percent=(v:number|null|undefined)=>v==null?'—':num(v*100)+' %';
 const missing=()=>'<small>'+esc(t('Nicht erfasst'))+'</small>';
 function delta(a:number|null|undefined,b:number|null|undefined,reliable:boolean,ratio=false){
  const change=compareValues(a,b,reliable);if(!change)return '—';
  const sign=change.absolute>0?'+':'';
  if(ratio)return sign+num(change.absolute*100)+' '+esc(t('Prozentpunkte'));
  return sign+num(change.absolute)+(change.relative===null?'':'<small>'+(change.relative>0?'+':'')+percent(change.relative)+'</small>');
 }
 function persist(){
  const url=new URL(location.href);
  for(const [key,value]of [['compareA',left.value],['compareB',right.value],['compareMin',String(minimum)]])url.searchParams.set(key,value);
  history.replaceState(null,'',url);
  document.querySelectorAll<HTMLElement>('[data-share-page]').forEach(button=>{
   const target=new URL(button.dataset.shareUrl||location.href,location.href);
   for(const key of ['compareA','compareB','compareMin'])target.searchParams.set(key,url.searchParams.get(key)!);
   button.dataset.shareUrl=target.pathname+target.search;
  });
 }
 function render(save=false){
  const a=find(left.value)!,b=find(right.value)!,result=compareSnapshots(a,b,minimum);
  range.value=input.value=String(minimum);range.setAttribute('aria-valuetext',num(minimum)+' '+t('Punkte'));
  const labelA='A · '+a.label,labelB='B · '+b.label;
  for(const id of ['heading-a','alliance-a'])$(id).textContent=labelA;
  for(const id of ['heading-b','alliance-b'])$(id).textContent=labelB;
  $('snapshots').innerHTML=[a,b].map((s,i)=>'<article class="cmp-card"><h3>'+esc((i===0?labelA:labelB))+'</h3><p>'+esc(t(s.phaseLabel))+' · S105 / S'+s.opponentServer+'</p><p>'+esc(t(s.note))+'</p><small>'+esc(t(s.membership))+'</small></article>').join('');
  const notes=[t('Änderungen beziehen sich auf B minus A. Die Gruppen enthalten nicht zwingend dieselben Spieler.')];
  notes.push(t(result.reliable?'Beide Aufnahmen sind ab der gewählten Mindestgrenze vollständig erfasst.':'Mindestens eine Erfassung ist unvollständig oder ihre Vollständigkeit ist nicht belegt. Differenzen werden deshalb ausgeblendet.'));
  if(result.differentPhases)notes.push(t('Die Aufnahmephasen unterscheiden sich oder sind nicht eindeutig belegt. Die Werte ergeben keinen normierten Leistungsvergleich.'));
  if(a.id===b.id)notes.push(t('Es ist zweimal dieselbe Aufnahme ausgewählt.'));
  $('status').innerHTML=notes.map(n=>'<p>'+esc(n)+'</p>').join('');
  const homeA=result.left.servers.get(105),homeB=result.right.servers.get(105);
  const pointShare=(summary:typeof result.left,s:ComparisonSnapshot)=>{
   const home=summary.servers.get(105)?.points??0,opponent=summary.servers.get(s.opponentServer)?.points??0;
   return home+opponent?home/(home+opponent):null;
  };
  const metrics:[string,number|null|undefined,number|null|undefined,boolean?][]=[
   ['Spieler',homeA?.count,homeB?.count],['Systempunkte',homeA?.points,homeB?.points],['Median / Spieler',homeA?.median,homeB?.median],
   ['Punkteanteil am direkten Serververgleich',pointShare(result.left,a),pointShare(result.right,b),true],
  ];
  $('home').innerHTML=metrics.map(([label,x,y,ratio])=>'<tr><th scope="row">'+esc(t(label))+'</th><td>'+(ratio?percent(x):num(x))+'</td><td>'+(ratio?percent(y):num(y))+'</td><td>'+delta(x,y,result.reliable,ratio)+'</td></tr>').join('');
  $('bars').innerHTML=[a,b].map((s,i)=>{
   const summary=i===0?result.left:result.right,p=pointShare(summary,s);
   return '<div><p>'+esc(i===0?labelA:labelB)+' · S105: '+percent(p)+' · S'+s.opponentServer+': '+percent(p===null?null:1-p)+'</p><div class="cmp-track" role="img" aria-label="'+esc(t('Punkteanteile'))+'"><span style="width:'+(p===null?0:p*100)+'%"></span><span style="width:'+(p===null?0:(1-p)*100)+'%"></span></div></div>';
  }).join('');
  $('servers').innerHTML=[...new Set([...result.left.servers.keys(),...result.right.servers.keys()])].sort((x,y)=>x-y).map(id=>{
   const x=result.left.servers.get(id),y=result.right.servers.get(id);
   return '<tr><th scope="row">S'+id+'</th><td>'+(x?num(x.count):missing())+'</td><td>'+(x?num(x.points):missing())+'</td><td>'+(y?num(y.count):missing())+'</td><td>'+(y?num(y.points):missing())+'</td><td>'+delta(x?.points,y?.points,result.reliable)+'</td></tr>';
  }).join('');
  const selectedMetric=metric.value as ComparisonMetric;
  const rows=result.alliances.filter(row=>{
   const item=row.right||row.left!;
   return (!server.value||(server.value==='opponents'?[a.opponentServer,b.opponentServer].includes(item.server):item.server===Number(server.value)))
    &&[item.tag,row.left?.name||'',row.right?.name||''].join(' ').toLocaleLowerCase().includes(search.value.trim().toLocaleLowerCase());
  }).sort((x,y)=>Math.max(y.left?.[selectedMetric]??-1,y.right?.[selectedMetric]??-1)-Math.max(x.left?.[selectedMetric]??-1,x.right?.[selectedMetric]??-1)||(x.key<y.key?-1:1));
  const value=(item:typeof result.alliances[number]['left'])=>{
   if(!item)return missing();
   if(selectedMetric==='coverage')return item.coverage===null?esc(t('Mitgliederstand fehlt')):percent(item.coverage)+'<small>'+num(item.count)+' / '+num(item.members)+'</small>';
   return num(item[selectedMetric]);
  };
  $('alliances').innerHTML=rows.map(row=>{
   const item=row.right||row.left!;
   const name=row.left&&row.right&&row.left.name!==row.right.name ? row.left.name+' → '+row.right.name:item.name;
   return '<tr><th scope="row">['+esc(item.tag||'—')+']<small>'+esc(name)+'</small></th><td>S'+item.server+'</td><td>'+value(row.left)+'</td><td>'+value(row.right)+'</td><td>'+delta(row.left?.[selectedMetric],row.right?.[selectedMetric],result.reliable,selectedMetric==='coverage')+'</td></tr>';
  }).join('')||'<tr><td colspan="5">'+esc(t('Keine passenden Allianzen.'))+'</td></tr>';
  $('alliance-count').textContent=num(rows.length)+' '+t('Allianzen');
  if(save)persist();
 }
 const changePair=()=>{minimum=Math.max(minimum,comparisonFloor(find(left.value)!,find(right.value)!));render(true);};
 left.onchange=right.onchange=changePair;
 $('swap').onclick=()=>{const old=left.value;left.value=right.value;right.value=old;render(true);};
 range.oninput=()=>{minimum=clampComparisonMinimum(Number(range.value));render(true);};
 input.onchange=()=>{minimum=clampComparisonMinimum(Number(input.value));render(true);};
 metric.onchange=server.onchange=()=>render();search.oninput=()=>render();
 panel.addEventListener('toggle',()=>{if(panel.open)persist();});
 document.querySelectorAll<HTMLAnchorElement>('a[href="#eventvergleich"]').forEach(link=>link.addEventListener('click',()=>{panel.open=true;}));
 window.addEventListener('pageshow',()=>render());
 if(params.has('compareA')||params.has('compareB'))panel.open=true;
 render();
}
