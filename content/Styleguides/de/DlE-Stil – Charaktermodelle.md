# DlE-Stil – Charaktermodelle

## Zweck

Charaktermodelle sind die verbindliche visuelle Quelle für wiederkehrende Figuren. Sie müssen Gesicht, Körperbau, Kleidung, Farben und charakteristische Details so eindeutig festlegen, dass neue Avatare, Chatbilder und Szenen dieselbe Figur zuverlässig reproduzieren können.

Diese Richtlinie wurde aus den vorhandenen Referenzmodellen in `Galerie/Charaktermodelle` abgeleitet. Die ursprüngliche M1-Grundserie verwendet das Format 1024 × 1536 Pixel. Mit M2 kommt eine individuellere Weltserie hinzu, deren Format vom benötigten Referenzumfang abhängt.

## Verbindliches Grundformat der M1-Grundserie

- Hochformat im Verhältnis **2:3**, bevorzugt **1024 × 1536 Pixel** oder größer im exakt gleichen Verhältnis.
- Dunkle, filmische Charaktertafel mit zwei deutlich lesbaren Bereichen:
  - links die Identität und eine dominante Ganzkörperdarstellung,
  - rechts die sachlichen Referenzmodule.
- Das Raster ist ein Ordnungsgerüst und **keine sichtbare moderne Benutzeroberfläche**. Der fertige Bogen wirkt wie eine kuratierte Fantasy-Konzepttafel, nicht wie ein Dashboard oder eine Sammlung gleichförmiger Karten.
- Außenabstand bei 1024 Pixel Breite: ungefähr 24–32 Pixel.
- Spaltenverhältnis: ungefähr **48 % links / 52 % rechts**; zulässiger Bereich für die linke Spalte 45–52 %.
- Schmaler, optisch ruhiger Mittelsteg von ungefähr 12–20 Pixeln.
- Alle Inhalte bleiben innerhalb einer sicheren Randzone. Hörner, Haare, Waffen, Name und Fußspitzen dürfen nicht angeschnitten werden.
- Feine Linien, Rahmen und Modulabstände bilden ein gemeinsames Raster. Sie dürfen durch Patina, Schatten, Stoff, Architektur oder Licht teilweise in die Bildwelt übergehen. Freie Fläche ist erwünscht; Module werden nicht bis zur Unlesbarkeit verdichtet.

## M2 – Individuelle Charakterwelten (Weltserie)

- M2 individualisiert die Modelle stärker anhand ihrer eigenen Welt. Schauplatz, Architektur, Requisiten, Licht, Materialien und persönliche Symbolik werden ebenso verbindlich wie das Aussehen der Figur.
- Neue M2-Modelle entstehen bevorzugt im **16:9-Querformat**, möglichst mit 1920 × 1080 Pixeln oder größer. Die zusätzliche Breite gibt der Hauptszene links und dem Alternativoutfit rechts mehr Raum. Dazwischen stehen die gut lesbaren Referenzmodule. Bei begründetem Platzbedarf sind 2:3 und Quadrat weiterhin möglich.
- Der szenische Weltbereich und die sachlichen Referenzmodule bleiben klar lesbar, bilden aber eine gemeinsame Umgebung statt zwei gestalterisch getrennte Tafeln.
- Größere und detailreichere Enddateien sind ausdrücklich erwünscht. Entscheidend sind eine belastbare Gesichtsreferenz, Ganzkörperansichten, reproduzierbare Ausrüstung sowie lesbare Material- und Farbdetails.
- **Jedes M2-Modell enthält ein charakterbezogenes Alternativoutfit.** Das Hauptoutfit zeigt die bekannte Kernrolle der Figur; das Alternativoutfit macht bewusst eine andere, im Profil belegte Seite sichtbar, etwa Alltag statt Repräsentation, Fürsorge statt Kampf, Handwerk statt Führung oder Reise statt Hofleben.
- Das Alternativoutfit ist ein erzählerischer Gegenpol und kein bloßer Farbwechsel. Schnitt, Materialien, Ausrüstung und Körperhaltung müssen erklären, welche andere Seite der Figur gezeigt wird.
- Beide Outfits zeigen eindeutig dieselbe Person. Gesicht, Anatomie, Alter, Haut, Haare, Augen, Hörner, Schuppen und andere unverwechselbare Merkmale bleiben identisch. Wiederkehrende Farben, Materialien oder Symbole verbinden beide Ausstattungen, ohne sie gleichförmig zu machen.
- Die alternative Ausstattung wird mit mindestens einer gut lesbaren Ganzkörperansicht sowie geeigneten Detail- oder Porträtansichten auf demselben M2-Bogen dokumentiert.
- Die verbindliche Hauptfassung trägt den Namen `Spielername_Modell_Weltserie.png`. Zusätzliche Fassungen erhalten einen beschreibenden Suffix.

## Verbindliches Seitenraster

```text
┌──────────────────────┬─────────────────────────┐
│ NAME                 │ PORTRÄT   │ PROFIL      │
│ ROLLE                ├───────────┴─────────────┤
│ Merkmale             │ ANSICHTEN               │
│                      │ vorne │ Seite │ hinten  │
│                      ├─────────────────────────┤
│ dominante            │ DETAILS                 │
│ Ganzkörperfigur      │ 4–5 charakteristische  │
│ in Hero-Pose         │ Ausschnitte             │
│                      ├─────────────────────────┤
│ Banner/Emblem        │ MIMIK (AUSWAHL)         │
│                      │ 4–5 Gesichtsausdrücke   │
│                      ├─────────────────────────┤
│ kurzer Leitsatz      │ FARBPALETTE │ Kurzprofil│
└──────────────────────┴─────────────────────────┘
```

Das Schema beschreibt die Informationshierarchie, nicht die sichtbare Form eines technischen Wireframes. Die Reihenfolge der rechten Module ist verbindlich. Nur wenn ein körperliches Merkmal wichtiger als die Mimik ist, dürfen `DETAILS` und `MIMIK (AUSWAHL)` ihre Höhe tauschen. Porträt, Profil, Ansichten und Farbpalette bleiben immer vorhanden.

## Gemeinsame Designsprache

Alle Charaktermodelle verbinden **Referenztafel und filmische Szene**. Beide Anteile müssen im selben Bildraum glaubwürdig zusammengehören.

- Die linke Spalte ist eine atmosphärische Charakterinszenierung. Die rechte Spalte übernimmt deren Licht, Farben, Materialien und Hintergrundtiefe in ruhigerer Form.
- Dunkle Flächen besitzen sichtbare Materialität: geschwärztes Metall, verwitterter Stein, gealtertes Leder, dunkler Stoff, Rauch, Ruß oder sehr zurückhaltende Pergamentstruktur. Reines, makelloses Flächenschwarz wird vermieden.
- Rahmen wirken wie dünnes gealtertes Messing oder Metall. Leichte Unregelmäßigkeiten, Abrieb, unterbrochene Linien und lokale Schatten sind erwünscht.
- Module dürfen unterschiedliche Höhen haben und sich optisch an Figur, Banner oder Architektur anschmiegen. Perfekte Symmetrie ist kein Ziel.
- Hintergrund, Banner, Mantel oder Lichteffekte dürfen bis an Modulgrenzen reichen oder diese stellenweise überlagern, solange Beschriftungen und Referenzen klar bleiben.
- Die Komposition hat eine erzählerische Hierarchie: zuerst Gesicht und Hero-Figur, danach Name und Silhouette, anschließend Porträt und Ansichten, zuletzt Details, Mimik und Palette.
- Jede Tafel erhält eine charakterbezogene Handschrift durch Namenszug, Akzentfarbe, Umgebung und ein bestätigtes persönliches Motiv. Das gemeinsame Raster darf diese Individualität nicht einebnen.
- Der Gesamteindruck ist hochwertig und ausgearbeitet, aber nicht steril. Patina, Gebrauchsspuren, leichte atmosphärische Unruhe und räumliche Tiefe gehören zum DlE-Stil.

## Flächenverteilung

### Linke Spalte: Identität und Wirkung

- **Kopfbereich, etwa 9–13 % der Seitenhöhe:** Spielername als größte typografische Ebene; darunter Rolle oder Archetyp in deutlich kleinerer Versalschrift.
- **Merkmalliste, etwa 10–18 %:** vier bis höchstens acht kurze Begriffe als vertikale Liste mit kleinen Rauten-, Stern-, Kronen- oder Drachenzeichen. Sie beschreiben Persönlichkeit oder Funktion und ersetzen keine visuellen Referenzen. Große runde Symbolschaltflächen und gleichförmige Icon-Kacheln sind nicht zulässig.
- **Hero-Darstellung, etwa 65–78 %:** Figur möglichst vollständig, vom Kopf bis zu den Füßen. Die Pose vermittelt Persönlichkeit, bleibt aber neutral genug, um Kleidung und Silhouette beurteilen zu können.
- **Leitsatz, etwa 5–9 % am unteren Rand:** ein kurzer, bestätigter Satz mit höchstens zwei Zeilen. Er darf entfallen, wenn dadurch die Figur größer und klarer gezeigt werden kann.
- Allianzbanner, Drachenemblem oder Ortsbezug liegen hinter oder neben der Figur und bleiben visuell untergeordnet.

### Rechte Spalte: Reproduzierbare Referenz

1. **Porträt und Profil, etwa 20–24 %:** zwei gleich große Kopfbilder. Links eine frontale oder leichte Dreiviertelansicht, rechts ein echtes Profil. Kopfgröße, Licht und Ausschnitt sind vergleichbar.
2. **Ansichten, etwa 27–34 %:** mindestens vorne, Seite und hinten; eine zweite Seiten- oder Dreiviertelansicht ist optional. Neutrale Haltung, gleicher Maßstab, einheitliche Kleidung und ruhiger dunkler Hintergrund.
3. **Details, etwa 12–17 %:** vier bis fünf gleichartig gerahmte Ausschnitte. Nur identitätsstiftende Merkmale zeigen, zum Beispiel Augen, Schmuck, Tätowierung, Waffe, Rüstung, Mantelwappen oder Begleiter.
4. **Mimik (Auswahl), etwa 10–14 %:** vier bis fünf eng beschnittene Gesichtsbilder mit klar unterscheidbaren, aber glaubwürdigen Ausdrücken.
5. **Farbpalette und Kurzprofil, etwa 6–10 %:** fünf bis sieben kreisförmige Farbfelder in der Reihenfolge Hauptfarbe, Sekundärfarbe, Metall, Haut/Fell, Akzent und optional Magie- oder Augenfarbe. Daneben höchstens vier kurze Charakterbegriffe.

Die Module der rechten Spalte teilen eine gemeinsame Grundlinie, müssen aber nicht wie identische Karten aussehen. Wechselnde Höhen, einzelne offene Kanten und eine teilweise Einbettung in Hintergrund oder Licht sorgen für den organischen Seriencharakter.

## Bildsprache

- Hochwertige, filmische und halb-realistische Dark-Fantasy-Illustration im Stil edler Game-Art.
- Glaubwürdige Anatomie, Materialien und Beleuchtung; keine deutlich cartoonhafte, animeartige oder fotografisch beliebige Darstellung.
- Dunkles Navy, Anthrazit und Schwarz bilden die gemeinsame Basis. Gealtertes Gold, Messing und warmes Bernsteinlicht verbinden alle Charaktertafeln mit der DlE-Bildwelt.
- Die individuelle Akzentfarbe darf stark variieren, zum Beispiel Rot, Grün oder Blau. Sie erscheint kontrolliert in Kleidung, Emblem, Lichtkante und Farbpalette, nicht als vollflächiger Farbstich.
- Hintergründe zeigen Burg, Allianzsaal, Stadt oder Lager nur atmosphärisch. Sie unterstützen Herkunft und Rolle, dürfen aber weder Figur noch Referenzmodule überstrahlen.
- Der Hintergrund endet nicht hart an der Mittelachse. Licht, Architektur, Banner, Rauch oder Bodenstruktur verbinden beide Spalten subtil miteinander.
- Der Hauptcharakter ist die hellste und kontrastreichste Information der linken Spalte. Referenzansichten rechts sind sachlicher und möglichst gleichmäßig beleuchtet.
- Metalle, Leder, Stoff, Haut, Haare und Fell bleiben in allen Ansichten material- und farbgleich.
- Oberflächen zeigen feine Gebrauchsspuren und glaubwürdige Unebenheiten. Glatte Hochglanzflächen, makellose Vektorkanten und ein werblicher Premium-Produktlook passen nicht zur Serie.

## Charakterkonsistenz

Vor der Gestaltung werden die unveränderlichen Merkmale schriftlich festgelegt:

- Gesichtsform, Alterseindruck und Haut- oder Fellfarbe
- Augenfarbe und markante Augenmerkmale
- Frisur, Haarfarbe, Bart sowie Hörner oder Ohren
- Körpergröße, Statur und Proportionen
- Narben, Tätowierungen, Schuppen oder andere Hautmerkmale
- Hauptkleidung, Rüstungssilhouette und Mantelform
- wiederkehrende Farben und Metallart
- Schmuck, Waffe, Amulett, Tasche oder Begleiter
- Position und Form des Drachen- oder persönlichen Emblems

Diese Merkmale stimmen in Hero-Pose, Porträt, Profil, Ansichten, Details und Mimik überein. Ein Accessoire darf nur dann fehlen, wenn der betreffende Ausschnitt es naturgemäß nicht zeigt. Varianten einer Figur gehören in einen eigenen, eindeutig beschrifteten Modellbogen und werden nicht unkommentiert vermischt.

## Typografie und Beschriftung

- Der Spielername ist das einzige typografisch stark individualisierte Element. Eine klassische, gotische, gravierte oder handschriftlich-raue Display-Schrift soll zur Figur passen, solange der Name sofort lesbar bleibt. Der Namenszug darf prägnant sein, soll aber nicht wie ein übergroßes Logo den Kopfbereich beherrschen.
- Rolle und Modulüberschriften verwenden eine ruhige mittelalterliche Serifenschrift in Versalien.
- Fließtext und Merkmallisten bleiben schlicht, kontrastreich und deutlich kleiner als der Name.
- Farbgebung: warmes Elfenbein oder Altgold; die individuelle Akzentfarbe nur für kleine Symbole, Trennlinien oder einzelne Initialen.
- Verbindliche deutsche Modulnamen: `PORTRÄT`, `PROFIL`, `ANSICHTEN`, `VORNE`, `SEITE`, `HINTEN`, `DETAILS`, `MIMIK (AUSWAHL)` und `FARBPALETTE`.
- Texte werden nach der Bilderzeugung geprüft und bei Bedarf sauber nachgesetzt. Unleserliche KI-Schrift, Pseudowörter und zufällige Symbole bleiben niemals im finalen Modellbogen.
- Die Allianzbezeichnung wird ausschließlich als **DlE** geschrieben. `DRACHENRITTER` kann als Rollenbezeichnung erscheinen, wenn dies inhaltlich ausdrücklich gewünscht ist; es ersetzt nicht die aktuelle Allianzbezeichnung.

## Rahmen, Ornamente und Branding

- Feine Rahmen in gealtertem Gold, Messing oder der Akzentfarbe trennen die Module.
- Rahmen sind dünn und in ihrer Materialwirkung konsistent, dürfen aber sichtbar verwittert, stellenweise offen oder durch Schatten und Hintergrund teilweise aufgelöst sein.
- Ein geschlossener, makellos symmetrischer Außenrahmen ist nicht erforderlich. Architektur, Dunkelheit und Boden dürfen den Bildrand organischer abschließen.
- Schwere Schmuckrahmen, stark leuchtende Konturen und eine durchgehend saubere Vektorästhetik werden vermieden.
- Ein Drachenemblem darf auf Banner, Mantel, Rüstung oder Siegel erscheinen. Form und Position müssen innerhalb des Modellbogens identisch bleiben.
- Maximal ein großes Emblem in der linken Spalte und ein kleines Branding-Element im Fußbereich.
- Kronen, Herzen, Runen oder regionale Hinweise sind nur erlaubt, wenn sie zum bestätigten Charakter gehören.
- Signaturen sind optional und dürfen weder Palette noch Referenzdaten überlagern.

## Pflichtinhalt und optionale Elemente

| Element | Status | Mindestanforderung |
| --- | --- | --- |
| Spielername und Rolle | Pflicht | eindeutig und fehlerfrei |
| Hero-Ganzkörperansicht | Pflicht | vollständige Silhouette |
| Porträt und Profil | Pflicht | gleiches Gesicht, vergleichbarer Maßstab |
| Ansichten | Pflicht | vorne, Seite, hinten |
| Detailausschnitte | Pflicht | mindestens vier |
| Mimik | Pflicht | mindestens vier Ausdrücke |
| Farbpalette | Pflicht | fünf bis sieben Farbfelder |
| Merkmalliste | Pflicht | vier bis acht kurze Begriffe |
| Banner oder Drachenemblem | empfohlen | visuell untergeordnet |
| Leitsatz | optional | höchstens zwei Zeilen |
| Szenenimpressionen | optional | nur zusätzlich, nie statt Mimik oder Details |
| Waffe oder Begleiter | optional | nur wenn charakterprägend |

## Vorlage für neue Charaktere

Vor der Bilderzeugung wird mindestens dieses Briefing ausgefüllt:

```text
SPIELERNAME:
ROLLE / ARCHETYP:
4–8 CHARAKTERMERKMALE:
GESICHT / ALTERSEINDRUCK:
HAUT / AUGEN / HAARE:
KÖRPERBAU:
KLEIDUNG / RÜSTUNG:
HAUPTFARBEN:
AKZENTFARBE:
METALLART:
4–5 PFLICHTDETAILS:
WAFFE / ACCESSOIRE / BEGLEITER:
EMBLEM:
UMGEBUNG:
OPTIONALER LEITSATZ:
```

Fehlende Angaben werden nicht durch zufällige komplexe Tattoos, Wappen, Waffen oder Schmuckstücke ersetzt. Bei offenen Details ist eine einfache, später reproduzierbare Lösung vorzuziehen.

## Empfohlene Produktionsreihenfolge

1. Charakterbriefing und unveränderliche Merkmale festlegen.
2. Eine saubere neutrale Ganzkörperansicht sowie Porträt und Profil erzeugen.
3. Gesicht, Körperbau, Kleidung und Details freigeben, bevor weitere Varianten entstehen.
4. Front-, Seiten- und Rückansicht aus demselben freigegebenen Modell ableiten.
5. Detailausschnitte und Mimik mit identischen Merkmalen ergänzen.
6. Erst danach Hero-Pose, Hintergrund, Texte, Rahmen, Emblem und Farbpalette zum finalen Bogen zusammensetzen.
7. Den fertigen Modellbogen in Originalgröße und verkleinert prüfen.

## Qualitätskontrolle

Ein neues Charaktermodell wird erst abgelegt, wenn alle Fragen mit Ja beantwortet sind:

1. Verwendet M1 das Format 2:3 und M2 bevorzugt 16:9 oder ein begründetes alternatives Format, jeweils mit klarer Modulordnung?
2. Ist die Figur in Hero-Pose und Ansichten dieselbe Person mit identischem Körperbau?
3. Stimmen Gesicht, Haut, Augen, Haare, Narben, Tattoos, Hörner und Ohren in allen Feldern überein?
4. Sind Kleidung, Rüstung, Emblem, Schmuck und Waffen konstruktiv konsistent?
5. Zeigen Vorder-, Seiten- und Rückansicht tatsächlich dieselbe Kleidung ohne erfundene Elemente?
6. Sind Porträt und Profil klar erkennbar und nicht durch Kapuze, Haare oder Schatten unbrauchbar verdeckt?
7. Helfen die Detailfelder bei der späteren Reproduktion der Figur?
8. Unterscheiden sich die Mimiken sichtbar, ohne Gesicht und Alterseindruck zu verändern?
9. Sind alle Texte korrekt, lesbar und frei von Pseudowörtern?
10. Enthält die Tafel keine zusätzlichen Gliedmaßen, verschmolzenen Accessoires oder unlogischen Waffen?
11. Ist der Hintergrund ruhiger als die Figur und der Referenzbereich?
12. Funktioniert der Modellbogen auch verkleinert als klar gegliederte Referenz?
13. Wirkt der Bogen wie eine filmische Fantasy-Konzepttafel und nicht wie eine moderne Benutzeroberfläche?
14. Besitzen Rahmen, Flächen und Materialien glaubwürdige Patina und räumliche Tiefe?
15. Sind Hero-Szene und Referenzmodule durch Licht, Farbe oder Umgebung sichtbar miteinander verbunden?
16. Ist die Merkmalliste zurückhaltend gestaltet und frei von großen Icon-Schaltflächen?
17. Zeigt das M2-Alternativoutfit eine andere belegte Charakterseite statt lediglich eine umgefärbte Variante?
18. Bleibt die Figur in Haupt- und Alternativoutfit anhand aller Identitätsmerkmale eindeutig dieselbe Person?

## Vermeiden

- freie Seitenverhältnisse ohne funktionalen Grund oder Proportionen, die beim Wechsel ins Querformat durch Strecken oder Beschneiden der Figuren verloren gehen
- eine reine Heldenszene ohne sachliche Ansichten
- wechselnde Gesichter, Frisuren, Körperformen oder Altersstufen innerhalb eines Bogens
- unterschiedliche Kleidung zwischen Hero-Pose, Ansichten und Details
- zu kleine Ganzkörperansichten oder abgeschnittene Füße, Hörner und Waffen
- mehr als acht Merkmalswörter oder lange erklärende Textblöcke
- rein dekorative Detailfelder ohne Nutzen für die Wiedererkennbarkeit
- sterile Kartenraster, perfekte Spiegelsymmetrie und eine moderne Dashboard-Anmutung
- große runde Merkmals-Buttons oder gleichförmige Icon-Kacheln
- makellos glänzende Goldrahmen, saubere Vektorlinien und Hochglanz-Werbeoptik
- eine harte gestalterische Trennung zwischen Hero-Szene und Referenzspalte
- grelle Sci-Fi-Oberflächen und Neonrahmen
- zufällige Wappen, Signaturen, Slogans und nicht bestätigte Charaktereigenschaften
- unscharfe, niedrig aufgelöste oder sichtbar komprimierte Enddateien

## Ablage und Benennung

Finale Referenzmodelle werden unter `Galerie/Charaktermodelle` abgelegt.

```text
Spielername_Referenzmodell.Dateiendung
Spielername_Modell_Weltserie.Dateiendung
```

Weitere Ansichten und charakterbezogene Szenen folgen den Benennungsregeln in `Galerie/Charaktermodelle/README.md`. Als Endformat wird PNG empfohlen; JPEG ist nur für bewusst kleinere Dateien ohne Transparenz und ohne feine Textartefakte sinnvoll.
