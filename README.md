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
