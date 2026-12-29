# auto-shorts

Création et publication automatiques d'une vidéo par jour (motion design vertical 9:16).
Thème : « savoir caché », ce que tu ne vois pas, expliqué en 30 secondes.

- `engine/` : moteur de rendu (page HTML animée capturée par Playwright, encodée par ffmpeg).
  La musique et les effets sonores sont générés par le code : aucun son sous droits.
- `engine/savoir/` : moteur des vidéos « savoir caché » (outils de dessin, montage calé sur la voix, son).
  Continents : Natural Earth (domaine public), via world-atlas.
- `RESULTATS.md` : chiffres du compte et de la niche, à lire avant d'écrire.
- `ideas.md` : sujets possibles, à vérifier avant usage.
- `PIPELINE.md` : les étapes suivies chaque jour par la tâche planifiée.
- `scripts/` : le script JSON de chaque vidéo publiée.
- `history.json` : l'historique des publications (évite les doublons de sujet).
- `tools/push_media.sh` : met la vidéo en ligne sur la branche `media` (3 dernières vidéos).

Rendu manuel :

```bash
node engine/savoir/render.js examples/savoir-gps.json out/gps.mp4
node engine/savoir/render.js examples/savoir-gps.json out/gps.png --stills

# ancien moteur (typographie)
node engine/render.js examples/exemple.json out/test.mp4
node engine/render.js examples/exemple.json out/test.png --stills   # aperçu des scènes
```

Polices : Inter (SIL Open Font License 1.1).
