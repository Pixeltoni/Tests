# Klangbild – Audio-Visualizer & Song-Analyse

Eine einzelne HTML-Datei (`index.html`), die im Browser läuft. Keine Installation, keine Uploads: die Audiodatei bleibt lokal.

## Was es kann
- **Was heraussticht:** erkennt live und für den ganzen Song einzelne Klänge (Kick, Bass, Snare/Clap, Hi-Hat/Becken, Melodie/Stimme/Flächen) und zeigt, welcher gerade am auffälligsten ist. Der **Hauptklang** bleibt stabil und orientiert sich am Beat: Treffer auf dem Beat zählen voll, die Kick hat Vorrang, ein Wechsel braucht deutlichen Vorsprung über 1,5 s. Setzt der Beat aus (Breakdown), übernimmt nach etwa einer Sekunde der stärkste andere Klang, und kehrt die Kick zurück, ist sie nach rund zwei Schlägen wieder vorne. Die kleineren Sounds bleiben als eigene Effekte sichtbar. Kick über Tiefen-Onset plus Anschlag-Klick, Snare über rauschhafte Hochmitten (spektrale Flachheit), Hi-Hat über Onsets über 6 kHz, Bass und Melodie über ihren Grundpegel und ihre Tonalität. Im Demo-Groove: Kick 90 % Trefferquote / 92 % Präzision, Snare 100 % / 87 %, Hi-Hat 79 % / 97 %, Zeitfehler im Median 5 ms
- **Wechseltempo und manuelle Wahl:** Unter „Was heraussticht“ stellst du ein, wie träge der Hauptklang wechselt (Ruhig, Normal, Schnell). Tippst du auf einen Klang, wird er als Hauptklang fixiert. Nochmal tippen oder Esc schaltet zurück auf Automatik.
- **Ensemble:** Jeder Klang hat einen festen eigenen Bereich mit eigener Animation, nichts muss wechseln. Kick: pulsierender Kern mit Druckwellen. Bass: Wellenhügel. Melodie: Band mit Leitton. Snare: Strahlen und Blitz. Hi-Hat: Funkenregen.
- **Bühne:** jeder Klang hat seinen eigenen Effekt (Kick: Kern und Druckwellen, Snare: Blitz und Strahlen, Hi-Hats: Funken, Bass: Hügel am Boden, Melodie: Band in der Farbe des Leittons)
- **Spuren** in der Songübersicht für Kick, Snare und Hi-Hat plus Streifen mit dem jeweils auffälligsten Klang
- **Live-Visualisierung:** Spektrum als Balken (log. Frequenzachse, Peak-Kappen), Kreis-Ansicht mit Wellenform-Ring, stabiles Oszilloskop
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

Tastatur: Leertaste Play/Pause · ←/→ 5 s springen · 1–5 Ansicht wechseln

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
