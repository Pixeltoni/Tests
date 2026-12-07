# Klangbild – Audio-Visualizer & Song-Analyse

Eine einzelne HTML-Datei (`index.html`), die im Browser läuft. Keine Installation, keine Uploads: die Audiodatei bleibt lokal.

## Was es kann
- **Lo-Fi (Standard):** ein gemütliches Zimmer bei Nacht im Lo-Fi-Stil, gezeichnet und animiert, mit gedeckten Pastellfarben, Filmkorn und Vignette. Jeder Klang hat seinen festen Platz: Kick = die Schreibtischlampe atmet, Snare = ein Tropfen klatscht an die Scheibe und rinnt herunter, Hi-Hat = Staubkörnchen im Lichtkegel, Bass = Lautsprecher-Membran und warmer Schein am Boden, Melodie/Stimme = Noten steigen vom Plattenspieler auf (in der Farbe des Leittons). Das Spektrum leuchtet in den Fenstern der Stadt draußen (links tief, rechts hoch). Das Tempo dreht die Platte (eine Umdrehung pro Takt) und lässt die Pflanze wippen, der Wecker zeigt die BPM. Der Songteil färbt den Himmel: im Breakdown regnet es stärker, im Drop wird es warm.
- **Songteile:** Die Analyse teilt den Song taktweise in Breakdown, Aufbau, Drop, Höhepunkt und Groove (über Energie, Bassanteil und Kick-Dichte). Sie stehen als dünner Streifen in der Songübersicht, der aktuelle Teil wird im Bild angezeigt. Alle Ansichten reagieren auf den Drop (Tunnel-Schub, Funken, warmes Licht, Farbwechsel). Live gibt es eine einfachere Erkennung: Kommt der Kick nach einer Pause zurück, gilt das als Drop.
- **Strobo:** betrifft nur die verbundenen Lampen und ist standardmäßig aus. Mit „Strobo an“ blitzen sie im Drop auf jeden Kick. Vorsicht bei Lichtempfindlichkeit.
- **Was heraussticht:** erkennt live und für den ganzen Song einzelne Klänge (Kick, Bass, Snare/Clap, Hi-Hat/Becken, Melodie/Stimme/Flächen) und zeigt, welcher gerade am auffälligsten ist. Der **Hauptklang** richtet sich nach dem Tempo-Raster: Für Dateien wird er pro Takt entschieden, nur Treffer auf einem Beat zählen voll, und gewechselt wird nur auf einem Taktanfang (Taktanfänge werden über Akkordwechsel und Bass-Onsets bestimmt). Setzt der Beat-Träger einen ganzen Takt aus, übernimmt sofort der stärkste andere Klang. Der Puls der Bühne kommt aus den Beats, Taktanfänge sind stärker.
- **Bestandteile (Stems):** trennt jede geladene Datei beim Abspielen live in **Drums, Bass, Gesang/Lead und Melodie/Rest**, mit Mischpult (S = nur diese Spur, M = stumm, Lautstärke 0–150 %). Alles auf 100 % klingt exakt wie das Original. Darunter Spuren, wie laut jeder Bestandteil über den ganzen Song ist, und die Anteile am Klang. Die Trennung läuft komplett im Browser (AudioWorklet), ohne Upload und ohne KI-Modell: Schläge vs. gehaltene Töne per Medianfilter, Bass unter ~200 Hz, Gesang über Stereo-Mitte und darüber, dass er sich nicht wie die Begleit-Loops taktweise wiederholt (bei fast monoen Aufnahmen, z. B. Live-Mitschnitten, entscheidet nur die Wiederholung). Bild und Ton bleiben trotz ~0,3 s Verzögerung synchron. Für geladene Dateien kennt die Trennung die Kick-Zeitpunkte aus der Analyse: Tiefen direkt nach einer Kick gehen zu den Drums, Tiefen ohne Kick zum Bass. Die Effekte folgen dem Mischpult: Was stumm ist, löst nichts aus. Messung an einem Testsong mit bekannten Einzelspuren (SDR): Drums 15 dB, Gesang 12 dB, Melodie/Rest 5 dB, Bass 2 dB (kurze gezupfte Basstöne landen teils bei den Drums). Ein KI-Trenner wie Demucs trennt sauberer, ist aber zu groß für den Browser.
- **Schlagzeug-Erkennung für Dateien:** Kick, Snare/Clap und Hi-Hat werden mit Blick auf den ganzen Song bestimmt. Gehaltene Töne (Bass, Flächen, Gitarren, Gesang) werden per Median-Filter von Schlägen getrennt, Snare und Hi-Hat nur im Schlag-Anteil gesucht. Eine Kick erkennt man an der fallenden Tonhöhe der Tiefen, so wird sie nicht mit Basstönen verwechselt (auch 808 und weiche Lo-Fi-Kicks). Die Snare muss rauschen und nachklingen (kein Kick-Klick, kein Lead-Anschlag). Schwellen passen sich an leise und laute Songteile an. Gemessen an sechs Testsongs (House, Hip-Hop mit 808, Rock, Drum & Bass, Lo-Fi, Song mit leisem Intro und Breakdown): Trefferquote (F1) Kick 0,99, Snare 0,97, Hi-Hat 0,98, vorher 0,78 / 0,80 / 0,76. Das Tempo nutzt den Snare-Abstand (Backbeat), um halbes und doppeltes Tempo zu unterscheiden. Liegen die Kicks zwischen den erkannten Beats (laute Offbeat-Hi-Hats), wird das Beat-Raster um einen halben Beat korrigiert.
- **Live-Erkennung** (Mikro/Tab): Hi-Hats auch bei dichten Mustern, Kicks ohne Klick (808) über die fallende Tonhöhe, Snare auf der Kick nur, wenn ihr Rauschen nachklingt.
- **Wechseltempo und manuelle Wahl:** Unter „Was heraussticht“ stellst du ein, wie träge der Hauptklang wechselt (Ruhig, Normal, Schnell). Tippst du auf einen Klang, wird er als Hauptklang fixiert. Nochmal tippen oder Esc schaltet zurück auf Automatik.
- **Ensemble:** Ein einziges Objekt, dessen Teile fest je einem Klang gehören, deshalb muss nichts wechseln. Kern = Kick (mit Druckwellen), Ring = Bass (atmet mit dem Tiefenspektrum), Band = Melodie (in der Farbe des Leittons), Strahlen = Snare (gehen bei jedem Schlag auf), Funkenhülle = Hi-Hat. Eine Legende unten links zeigt die Zuordnung.
- **Tunnel:** Neon-Tunnel nach dem Referenzvideo. Symmetrische Bögen mit weißem Kern und farbigem Glühen fliegen im Tempo auf dich zu. Form und Farbe wechseln alle 4 Takte (Kreis/Cyan, Sechseck/Magenta, Quadrat/Weiß-Pink, Dreieck/Blau). Kick = Schub und dicke, grelle Bögen vorne, Snare = Drehimpuls, Hi-Hat = Kometen, Bass = Tunnelweite, Melodie = zuckende Blitzlinie entlang der Form.
- **Spuren** in der Songübersicht für Kick, Snare und Hi-Hat plus Streifen mit dem jeweils auffälligsten Klang
- **Balken:** Live-Spektrum als Balken (log. Frequenzachse, Peak-Kappen), die Bänder des Hauptklangs leuchten auf
- **Spektrogramm** (30 Hz – 16 kHz, logarithmisch) und **Stereobild** (Goniometer, Korrelation, Breite)
- **Songübersicht** mit farbcodierter Wellenform (Bässe/Mitten/Höhen), Beat-Raster und Taktanfängen; Klicken zum Springen
- **Tempo/BPM:** Spectral-Flux-Onsets, Autokorrelation, Beat-Tracking per dynamischer Programmierung, Feinjustierung über Regressionsgerade durch das Beat-Raster
- **Tonart** (Krumhansl-Profile auf Chromagramm) inkl. Camelot-Code
- **Lautheit** (LUFS nach BS.1770 mit K-Gewichtung und Gating, angenähert), Spitzenpegel, PLR
- Live: Frequenzbänder, Chroma, Helligkeit (spektraler Schwerpunkt), RMS
- **Mikrofon-Modus** mit Live-Beat- und Tempoerkennung
- **Demo-Groove** (synthetisch, 124 BPM, a-Moll) zum Prüfen der Genauigkeit

## Starten
`index.html` im Browser öffnen (Chrome, Edge, Firefox, Safari). Für das Mikrofon die Seite über `http://localhost` oder HTTPS öffnen, z. B. `python3 -m http.server` und dann http://localhost:8000.

Tastatur: Leertaste Play/Pause · ←/→ 5 s springen · 1–4 Ansicht (Ensemble, Tunnel, Balken, Lo-Fi) wechseln · T Trennung an/aus · Shift+1–4 Bestandteil solo · F oder Doppelklick aufs Bild: Vollbild (Steuerung blendet sich nach 2,5 s aus)

## Govee-Lampen im Takt (Bluetooth)
Klangbild kann Govee-Birnen wie die **H600D** direkt per Bluetooth steuern, ohne Zusatzprogramm. Die H600D hat keine LAN-API, und die Govee-Cloud ist für den Takt zu langsam, deshalb Bluetooth.

**Voraussetzungen**
- Chrome oder Edge auf einem Computer (Windows, macOS, ChromeOS) oder Android mit Bluetooth. Firefox, Safari und iPhone/iPad können kein Web Bluetooth.
- Klangbild lokal öffnen, nicht in einer eingebetteten Vorschau: `python3 -m http.server` im Ordner starten und http://localhost:8000 aufrufen (die Datei per Doppelklick geht oft auch).
- Die Birnen sind in der Govee-App eingerichtet und eingeschaltet (Strom an). Die Birnen nehmen nur **eine** Bluetooth-Verbindung an: Govee-App auf dem Handy vorher ganz schließen, notfalls Bluetooth am Handy kurz aus.
- Abstand zum Computer am besten unter 5–8 m.

**So geht's**
1. Rechts im Kasten **Lampen** auf **Lampe verbinden** klicken. Chrome zeigt eine Liste, die Birne heißt meist `ihoment_H600D_XXXX` oder `Govee_H600D_XXXX`. Auswählen, **Koppeln**.
2. Für jede weitere Birne nochmal **Lampe verbinden** (Chrome schafft meist 5–7 gleichzeitig).
3. **Test** drücken: Die Birnen sollten rot, grün, blau zeigen. Bleiben sie dunkel oder falsch, unter **Befehl** „Variante B“ oder „Segmente“ wählen (das startet den Test erneut).
4. Song, Demo, Mikrofon oder Tab-Ton starten.

**Lichtmodi**
- **Im Takt:** jede Birne pulsiert auf jeden Beat, Farben aus einer Palette, die bei jedem Drop weiterschaltet, mehrere Birnen wechseln sich ab. Breakdown dunkel, Aufbau heller, Drop mit weißem Blitz und neuer Palette. Mit „Strobo an“ blitzen die Birnen im Drop weiß auf jeden Kick (Vorsicht bei Lichtempfindlichkeit).
- **Ruhig:** langsamer Farbverlauf in der Palette, Helligkeit folgt der Energie, kein Pulsieren.
- **Aus:** Klangbild sendet nichts mehr, die Birnen bleiben, wie sie sind.
- **Helligkeit** begrenzt die maximale Helligkeit.

Bluetooth hat etwas Verzögerung (meist 50–150 ms). Reißt die Verbindung ab, verbindet Klangbild automatisch neu. Die Lampenliste geht beim Neuladen der Seite verloren, dann einfach neu verbinden.

## Spotify analysieren
Spotify-Audio ist DRM-geschützt, und die Spotify-API liefert seit Ende 2024 für neue Apps keine BPM/Tonart-Daten mehr. Klangbild hört deshalb einfach den Ton mit:

**A) Spotify Web Player im Browser (Chrome/Edge, am einfachsten)**
1. Klangbild lokal öffnen (`python3 -m http.server`, dann http://localhost:8000).
2. In einem zweiten Tab https://open.spotify.com öffnen und einen Song starten.
3. In Klangbild auf **Tab-Ton (Spotify)** klicken, den Spotify-Tab wählen und **„Tab-Audio teilen“** anhaken.
   Unter Windows kannst du statt eines Tabs auch den ganzen Bildschirm mit „Systemaudio teilen“ wählen, dann geht auch die Desktop-App.

**B) Spotify-Desktop-App über ein virtuelles Audiokabel**
- macOS: [BlackHole 2ch](https://existential.audio/blackhole/) installieren. In „Audio-MIDI-Setup“ ein *Gerät mit mehreren Ausgängen* aus Lautsprechern + BlackHole anlegen und als Ausgabe wählen (so hörst du weiter mit).
- Windows: [VB-Cable](https://vb-audio.com/Cable/) installieren und in Spotify (Einstellungen → Wiedergabe → Ausgabegerät, falls angeboten) oder in Windows (Einstellungen → System → Sound → App-Lautstärke) als Ausgabe für Spotify wählen. Mithören: in den Aufnahmegeräten bei „CABLE Output“ → Eigenschaften → Abhören → „Dieses Gerät als Wiedergabequelle verwenden“.
- Dann in Klangbild **Mikrofon** klicken und im Browser das virtuelle Gerät (BlackHole / CABLE Output) als Mikrofon erlauben.

Im Live-Modus gibt es Spektrum, Spektrogramm, Stereobild, Bänder, Chroma, Live-Beats und ein Live-Tempo aus den letzten 8 Sekunden. Die Komplettanalyse (Beat-Raster, Tonart, LUFS) gibt es nur für geladene Dateien.

Ansicht, Wechseltempo und Lautstärken werden im Browser gemerkt (Strobo startet aus Sicherheitsgründen immer aus). Ein 17-Minuten-Mitschnitt ist in etwa 18 s analysiert, mit Stem-Spuren in etwa 25 s.
