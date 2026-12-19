import {expeditionReports} from './expedition-reports';
import type {ComparisonSnapshot} from '../scripts/expedition-comparison';

const metadata: Record<string,{phase:string; phaseLabel:string; membership:string; note:string}> = {
 '2026-10-10':{phase:'unknown',phaseLabel:'Aufnahmephase nicht belegt',membership:'Mitgliederstand: 10.10.2026 · 20 Allianzen',note:'Screenshots gegen 16:49 Uhr. Die Aufnahmephase ist nicht eindeutig belegt.'},
 '2026-10-17':{phase:'unknown',phaseLabel:'Aufnahmephase nicht belegt',membership:'Mitgliederstand: 18.10.2026 · 19 zugeordnete Allianzen',note:'720 Ränge erfasst. Ein verdeckter Allianztitel wird nicht für Mitgliederquoten verwendet.'},
 '2026-10-24':{phase:'post-conquest',phaseLabel:'Direkt nach der Eroberung',membership:'Mitgliederstand: 24.10.2026 · gegen 19:14 Uhr · 20 Allianzen',note:'688 Ränge aus dem Video direkt nach der Eroberung. Mitgliederzahlen stammen aus der späteren Aufnahme.'},
 '2026-12-05':{phase:'post-conquest',phaseLabel:'Direkt nach der Eroberung',membership:'Mitgliederstand: 05.12.2026 · gegen 17:33 Uhr · 13 Allianzen',note:'Video bis Rang 668 mit 6.930 Punkten. Vollständige Erfassung ab 10.000 Punkten; darunter nur Ausschnittswerte.'},
 '2026-12-12':{phase:'post-conquest',phaseLabel:'Direkt nach der Eroberung',membership:"Mitgliederstand: 12.12.2026 · 15 Allianzen S105 und 14 Allianzen S106",note:"745 fortlaufende Ränge bis 60 Punkte. Vollständige Erfassung ab 1.000 Punkten. Mitgliederzahlen stammen aus der späteren Aufnahme."},
 '2026-12-19':{phase:'post-defense',phaseLabel:"Kurz nach erfolgreicher Verteidigung",membership:"Mitgliederstand: 19.12.2026 · je 20 Allianzen S105 und S108",note:"738 fortlaufende Ränge bis zehn Punkte. Vollständige Erfassung ab 1.000 Punkten. Verteidigungssieg von S105 in der Spielanzeige bestätigt; spätere Mitgliederaufnahme."},
};
export const comparisonSnapshots: ComparisonSnapshot[]=expeditionReports.flatMap(report=>{
 const make=(after=false):ComparisonSnapshot=>{
  const players=after&&'afterPlayers' in report.data ? report.data.afterPlayers : report.data.players;
  const known=new Map<string,ComparisonSnapshot['alliances'][number]>(report.data.alliances.map(a=>[`${a.server}:${a.tag}`,{server:a.server,tag:a.tag,name:a.tag==='DIE'?'DIE':a.alliance,members:a.members}]));
  for(const p of players)if(p.tag&&!known.has(`${p.server}:${p.tag}`))known.set(`${p.server}:${p.tag}`,{server:p.server,tag:p.tag,name:p.tag==='DIE'?'DIE':p.alliance,members:null});
  return {id:report.date+(after?':after':':before'),date:report.date,label:report.label,opponentServer:report.opponentServer,
   ...metadata[report.date],
   ...(after?{phase:'after-gathering',phaseLabel:'Nach der Sammelphase',note:'Spätere Rangliste während der Aufnahme verändert: ein Doppeleintrag entfernt, zwei frühere Spieler nicht eindeutig zugeordnet. Vollständiger zeitgleicher Endstand nicht belegt.'}:{}),
   completeFrom:after?null:('capture' in report.data?report.data.capture.completeFrom:1000),
   players:players.map(p=>[p.server,p.tag,p.points]),alliances:[...known.values()]};
 };
 return 'afterPlayers' in report.data?[make(),make(true)]:[make()];
});
