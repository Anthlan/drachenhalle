import december19 from "./expedition-2026-12-19.json";
import december19Text from "../../../../content/Drachenwissen/Analysen/de/2026_12_19_Expeditionswahnsinn.md?raw";
import december12 from "./expedition-2026-12-12.json";
import december12Text from "../../../../content/Drachenwissen/Analysen/de/2026_12_12_Expeditionswahnsinn.md?raw";
import december from "./expedition-2026-12-05.json";
import decemberText from "../../../../content/Drachenwissen/Analysen/de/2026_12_05_Expeditionswahnsinn.md?raw";
import latest from "./expedition-2026-10-24.json";
import latestText from "../../../../content/Drachenwissen/Analysen/de/2026_10_24_Expeditionswahnsinn.md?raw";
import previous from "./expedition-2026-10-10.json";
import current from "./expedition-2026-10-17.json";
import previousText from "../../../../content/Drachenwissen/Analysen/de/2026_10_10_Expeditionswahnsinn.md?raw";
import currentText from "../../../../content/Drachenwissen/Analysen/de/2026_10_17_Expeditionswahnsinn.md?raw";

export const expeditionReports = [
  { date: "2026-10-10", label: "10.10.2026", opponentServer: 97, minimumPoints: 1000, data: previous, analysisText: previousText },
  { date: "2026-10-17", label: "17.10.2026", opponentServer: 107, minimumPoints: 1000, data: current, analysisText: currentText },
  { date: "2026-10-24", label: "24.10.2026", opponentServer: 109, minimumPoints: 1000, data: latest, analysisText: latestText },
  { date: "2026-12-05", label: "05.12.2026", opponentServer: 110, minimumPoints: 10000, data: december, analysisText: decemberText },
  { date: "2026-12-12", label: "12.12.2026", opponentServer: 106, minimumPoints: 1000, data: december12, analysisText: december12Text },
  { date: "2026-12-19", label: "19.12.2026", opponentServer: 108, minimumPoints: 1000, data: december19, analysisText: december19Text },
];
export const latestExpeditionReport = expeditionReports.at(-1)!;
