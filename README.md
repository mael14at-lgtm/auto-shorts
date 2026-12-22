# auto-shorts

Création et publication automatiques d'une vidéo par jour (motion design, typographie animée, vertical 9:16).

- `engine/` : moteur de rendu (page HTML animée capturée par Playwright, encodée par ffmpeg).
  La musique et les effets sonores sont générés par le code : aucun son sous droits.
- `PIPELINE.md` : les étapes suivies chaque jour par la tâche planifiée.
- `scripts/` : le script JSON de chaque vidéo publiée.
- `history.json` : l'historique des publications (évite les doublons de sujet).
- `tools/push_media.sh` : met la vidéo en ligne sur la branche `media` (3 dernières vidéos).

Rendu manuel :

```bash
node engine/render.js examples/exemple.json out/test.mp4
node engine/render.js examples/exemple.json out/test.png --stills   # aperçu des scènes
```

Polices : Inter (SIL Open Font License 1.1).
