# Klangbild – Audio-Visualizer & Song-Analyse

Eine einzelne HTML-Datei (`index.html`), die im Browser läuft. Keine Installation, keine Uploads: die Audiodatei bleibt lokal.

## Was es kann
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

Tastatur: Leertaste Play/Pause · ←/→ 5 s springen · 1/2/3 Ansicht wechseln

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
