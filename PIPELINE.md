# Pipeline quotidien — instructions pour la tâche planifiée

Ce fichier est lu par Claude à chaque exécution de la tâche planifiée.
Il décrit, dans l'ordre, comment créer et publier **une** vidéo par jour,
sans intervention humaine.

## 0. Préparer la session

1. Attacher le dépôt avec l'outil `add_repo`
   (owner `mael14at-lgtm`, repo `auto-shorts`, access `push`),
   puis le cloner comme l'outil l'indique.
2. Lire `history.json`. Le prochain numéro est `max(number) + 1` (1 si la liste est vide).
3. Si une vidéo a déjà été publiée aujourd'hui (date du jour, fuseau
   `Europe/Zurich`, présente dans `history.json`), **s'arrêter** : rien à faire.

4. Vérifier le compte dans Metricool (`getScheduledPosts`, `brandId` 8383078, des
   30 derniers jours aux 30 prochains) : sujets déjà publiés, programmés ou en
   brouillon, et publications déjà prévues aujourd'hui à 18:00 (`draft: false`).
   - Ne jamais reprendre un sujet déjà publié ou programmé sur le compte,
     même dans un autre style.
   - Si une autre publication (hors brouillon) est déjà prévue à 18:00, ne pas
     publier à la même heure : prévenir l'utilisateur.

`drafts/` contient des scripts écartés : ne pas les publier ni reprendre leur sujet
sans l'accord de l'utilisateur.

## 1. Écrire le script

Créer `scripts/NNNN.json` (numéro sur 4 chiffres).

**Script préparé à l'avance** : si `scripts/NNNN.json` existe déjà pour ce numéro
(validé avec l'utilisateur), l'utiliser tel quel au lieu d'en écrire un nouveau,
puis passer à l'étape 1b s'il n'a pas encore de champ `voice`, sinon à l'étape 2.

**Thème de la chaîne** : mindset, argent, discipline, productivité,
habitudes, business. Ton direct, tutoiement, phrases courtes et percutantes,
en français.

**Règles**

- Sujet et angle **différents** de tous ceux de `history.json`
  (comparer les champs `theme` et `title`).
- Texte **original** : jamais de citation d'une personne réelle,
  jamais de copie d'un créateur.
- Pas de statistique ni de chiffre présenté comme un fait, sauf s'il est
  connu et vérifiable. Sinon, préférer des chiffres non factuels
  (« 365 jours », « 1 % par jour »).
- Pas de promesse d'argent facile, pas de conseil financier précis.
- 6 à 8 scènes. La première est un hook fort (question ou affirmation choc).
  La dernière est un appel à s'abonner.
- Jamais deux fois la même animation d'affilée. Utiliser au moins 5 animations
  différentes.
- Mots mis en avant entre astérisques : `*argent*`. 1 ou 2 par scène, maximum.
- Format vertical 9:16 : écrire court. Lignes de `split` : 18 caractères maximum ; lignes de `stack` et
  options de `swap` : 11 caractères maximum. Au-delà, le moteur réduit la taille du texte.
- Durée totale visée : 25 à 40 s (le moteur calcule la durée de chaque scène).

**Format** (exemple complet : `examples/exemple.json`)

```json
{
  "number": 2,
  "theme": "résumé du sujet en quelques mots",
  "scenes": [
    { "anim": "slam",   "text": "Tu cours après *l'argent* ?", "prop": "coins",
      "say": "Tu cours après l'argent ?", "vo": [0, 1.4] },
    { "anim": "strike", "text": "Le problème c'est pas l'argent.", "strike": "l'argent.", "replace": "TOI." },
    { "anim": "swap",   "prefix": "Ce qui te rend riche, c'est ta", "options": ["chance", "diplôme", "patience", "VALEUR"] },
    { "anim": "stack",  "lines": ["Apprends.", "Construis.", "*Répète.*"], "bg": "focus" },
    { "anim": "count",  "value": 365, "suffix": " jours", "label": "pour devenir quelqu'un d'autre.", "prop": "rings" },
    { "anim": "split",  "lines": ["L'argent suit", "*la valeur.*"], "prop": "chart" },
    { "anim": "rise",   "text": "Abonne-toi pour ta dose de *mindset.*" }
  ],
  "title": "Titre YouTube (max 90 caractères)",
  "caption": "Légende courte + 4 à 6 hashtags pertinents"
}
```

**Animations disponibles (`anim`)**

| anim     | champs                                 | effet |
|----------|----------------------------------------|-------|
| `slam`   | `text`                                 | les mots arrivent un par un |
| `rise`   | `text`                                 | les lettres montent, surligneur sur les mots `*...*` |
| `split`  | `lines` (2 lignes)                     | lignes qui glissent en sens opposés, la ligne avec `*` est encadrée |
| `stack`  | `lines` (2 à 4 mots courts), `bg`      | grands mots empilés, plein / contour |
| `swap`   | `prefix`, `options` (3 à 5)            | mot qui défile, le dernier est retenu |
| `count`  | `value`, `prefix`, `suffix`, `label`   | chiffre qui roule |
| `strike` | `text`, `strike` (mot exact du texte), `replace` | mot barré puis remplacé |

Scènes illustrées (`engine/scenes.js`), à préférer aux animations de texte ci-dessus :

| `anim`    | champs                                      | effet |
|-----------|---------------------------------------------|-------|
| `eyes`    | `text`                                      | mur d'yeux qui fixent, puis se ferment |
| `sign`    | `lead`, `lines` (1 ou 2)                    | enseigne au néon qui s'allume sur un mur de briques |
| `bubbles` | `prefix`, `options` (3 ou 4, chute en dernier) | bulles de dialogue qui éclatent, il reste la chute |
| `crowd`   | `text`                                      | foule, une personne trébuche puis se fond dans la masse |
| `dust`    | `from`, `to`, `label` (optionnel)           | un mot tombe en particules qui en forment un autre |
| `panels`  | `lines` (3), `icons` (3 : `talk`, `up`, `check`, `bolt`) | trois panneaux de couleur avec pictogramme |
| `button`  | `text`, `button` (2 textes, optionnel)      | un curseur clique sur « S'abonner » |

`cut` (optionnel, transition d'entrée) : `bars`, `sweep`, `iris`, ou `travel` (par défaut).
`backdrop` (optionnel) : `dots`, `waves`, `floor`, `none`.

**Règle de variété (demande de l'utilisateur : ne pas revoir toujours les mêmes images).**
- Lire les `anim` des deux derniers scripts de `scripts/`. Au plus 2 scènes de la vidéo du jour
  peuvent reprendre une `anim` de la veille, et jamais à la même place.
- Chaque vidéo contient au moins 2 scènes illustrées nouvelles, dessinées pour son sujet et
  ajoutées à `engine/scenes.js` en vertical (1080×1920, zones sûres en tête du fichier) (objets, personnages, lieux, pas seulement du texte), et au
  tableau ci-dessus. Ajouter leur durée dans `extra` de `engine/render.js`.
- Une même vidéo n'utilise jamais deux fois la même `anim`, et utilise au moins 2 `cut` différents.
- Vérifier les nouvelles scènes avec `--stills` avant le rendu.

`prop` (optionnel, décor animé derrière le texte) : `coins`, `chart`, `arrows`, `rings`.
`bg` (optionnel) : grand mot en contour à l'arrière-plan.
Ne pas définir `theme` dans les scènes : les couleurs viennent de `palette`, au premier
niveau du script. Valeurs : `signal` (jaune, rouge, noir), `pop` (bleu, jaune, magenta),
`neon` (fond noir, accents fluo), `creme` (ancien style clair). Le champ est obligatoire :
utiliser `neon` (choix de l'utilisateur), sauf nouveau choix de l'utilisateur.

## 1b. Voix off (ElevenLabs)

Chaque scène a une phrase parlée, champ `say` : ce que la voix dit pendant la scène.
Elle reprend le texte à l'écran en phrase naturelle (« ×37 » s'écrit
« trente-sept fois »), 1 ou 2 phrases courtes, pas plus de 15 mots.

1. `account_get_usage` : vérifier qu'il reste assez de crédits
   (`character_limit - character_count` ≥ nombre de caractères de tous les `say`).
2. `creative_generate_speech` avec :
   - `prompt` : tous les `say` dans l'ordre, séparés par une espace ;
   - `voice_id` : `3Tp5mYhT9wrfnry9pzvV` (Hugo, voix FR) ;
   - `model_id` : `eleven_multilingual_v2` ;
   - `generations_count` : `1`. Ne jamais relancer l'appel pour réessayer (facturé deux fois).
3. `creative_get_flow_run_status` jusqu'à `all_completed`. Télécharger le MP3 avec
   `fallback_download_url` (hôte storage.googleapis.com) vers `voice/NNNN.mp3`.
4. Le résultat contient `words` (début et fin de chaque mot, en secondes).
   Pour chaque scène, écrire `"vo": [début du premier mot, fin du dernier mot]`
   de sa phrase `say`. Ajouter `"voice": "../voice/NNNN.mp3"` au script.

Le moteur place chaque phrase 0,6 s après le début de sa scène, allonge la scène
si la phrase est longue et baisse la musique sous la voix.

Si les crédits manquent ou si ElevenLabs échoue : ne pas mettre `voice` ni `vo`,
rendre la vidéo sans voix, et le noter dans `history.json` (`"voice": "non : <raison>"`).

## 2. Vérifier le rendu

```bash
node engine/render.js scripts/NNNN.json /tmp/stills.png --stills
```

Ouvrir l'image (une ligne par scène, 7 instants). Corriger le script si un texte
déborde, se chevauche ou est illisible, puis recommencer.
Le rendu doit réussir sans erreur (le moteur refuse une animation inconnue et
une durée hors de 10 à 90 s).

## 3. Rendre la vidéo

```bash
node engine/render.js scripts/NNNN.json out/NNNN.mp4
```

Compter environ 15 minutes (60 images/s, rendu en 4 parties parallèles) : lancer la commande en arrière-plan. Vérifier avec `ffprobe` : 1080×1920 (vertical), 60 i/s, piste audio
présente, durée cohérente. Vérifier aussi le volume (`ebur128`) : entre −17 et −13 LUFS.
Pour refaire seulement le son d'une vidéo déjà rendue : ajouter `--audio` à la commande.

## 4. Mettre la vidéo en ligne

La vidéo va sur la branche `media` (réécrite à chaque fois, 3 dernières vidéos
seulement) pour que le dépôt ne grossisse pas :

```bash
bash tools/push_media.sh out/NNNN.mp4
```

URL publique :
`https://raw.githubusercontent.com/mael14at-lgtm/auto-shorts/media/NNNN.mp4`
Vérifier avec `curl -sI` que l'URL répond 200 avant de publier.

## 5. Publier via Metricool

Outil `createScheduledPost` du connecteur Metricool :

- `blogId` : `8383078` (marque « Briwald »), fuseau `Europe/Zurich`.
- Date : aujourd'hui à 18:00 (Europe/Zurich). Si 18:00 est déjà passé ou à
  moins de 15 minutes, prendre maintenant + 15 minutes.
- `info` :
  - `autoPublish: true`, `draft: false`
  - `text` : la `caption` du script. Si la vidéo a une voix off ElevenLabs,
    ajouter à la fin, sur une nouvelle ligne : `Voix : ElevenLabs (elevenlabs.io)`
    (mention obligatoire avec le plan gratuit d'ElevenLabs). Ne pas l'ajouter si le
    script contient déjà la mention.
  - `media` : [URL publique de l'étape 4]
  - `providers` : `instagram`, `tiktok`, `youtube`
  - `instagramData` : `{"type": "REEL", "showReelOnFeed": true, "isAiGenerated": true}`
  - `tiktokData` : `{"privacyOption": "PUBLIC_TO_EVERYONE", "title": <title>, "isAigc": true}`
  - `youtubeData` : `{"title": <title>, "type": "short", "privacy": "public", "madeForKids": false, "category": "EDUCATION", "tags": [3 à 6 mots-clés]}`
  - Toujours `"type": "short"` pour YouTube : la chaîne ne publie que des Shorts, jamais de vidéo
    normale (demande de l'utilisateur du 22/12/2026).
  - `publicationDate` : `{"dateTime": "...", "timezone": "Europe/Zurich"}`

Si un réseau refuse, publier sur les autres et noter l'erreur dans `history.json`.

## 6. Enregistrer et pousser

Ajouter une entrée à `history.json` :

```json
{ "number": 2, "date": "AAAA-MM-JJ", "theme": "...", "title": "...",
  "video_url": "...", "scheduled_for": "...", "metricool": "ok | erreur ..." }
```

Puis commit sur `main` (`scripts/NNNN.json`, `voice/NNNN.mp3` et `history.json`) et push.
Ne jamais committer `out/` sur `main`.

## En cas d'échec

Ne jamais publier une vidéo qui n'a pas passé les étapes 2 et 3.
Si une étape échoue deux fois, s'arrêter et noter l'erreur dans `history.json`
(entrée avec `"metricool": "non publié : <raison>"`), puis committer.
