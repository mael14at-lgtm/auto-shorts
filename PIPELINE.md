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

## Quel moteur ?

- **Thème de la chaîne depuis le 23/12/2026 (demande de l'utilisateur) : « savoir caché ».**
  Toute nouvelle vidéo utilise `engine/savoir/` et suit les étapes ci-dessous.
- Un script préparé **sans** `"engine": "savoir"` (par exemple `drafts/regard-des-autres.json`) se rend avec l'ancien moteur :
  `node engine/render.js scripts/NNNN.json out/NNNN.mp4`. Ne plus écrire de nouveau script pour ce moteur
  ni de sujet mindset, argent ou motivation.

## 1. Écrire le script

**Vidéo déjà montée** : si `scripts/NNNN.json` contient `ready_url`, la vidéo est finie (voix comprise). Sauter les
étapes 1 à 4. Vérifier que l'adresse répond, puis passer à l'étape 5 avec `ready_url` comme `media` et `video_url`,
sans changer `title` ni `caption`, et ajouter `voice_credit` à la fin de la légende. Ne pas la recréer : si l'adresse
ne répond pas, essayer quand même la programmation, puis prévenir l'utilisateur si Metricool la refuse.

**Script préparé à l'avance** : si `scripts/NNNN.json` existe déjà pour ce numéro, l'utiliser tel quel,
après avoir contrôlé son accroche avec `viral-hooks` (corriger seulement si elle échoue à la checklist),
puis passer à l'étape 1b s'il n'a pas de champ `voice`, sinon à l'étape 2.

Sinon, créer `scripts/NNNN.json` (textes) et `scripts/NNNN.scenes.js` (dessins), numéro sur 4 chiffres.

**Le concept.** Un objet ou un geste de tous les jours, le mécanisme surprenant qu'il cache, une explication
en images. Promesse : « Ce que tu ne vois pas, expliqué en 30 secondes ». Tutoiement, phrases courtes,
précision scientifique, une touche d'humour à la fin. Modèle à égaler, validé par l'utilisateur :
`examples/savoir-gps.json` + `examples/savoir-gps.scenes.js`. Le regarder avec `--stills` avant de commencer.

**Lire `RESULTATS.md` d'abord** (demande de l'utilisateur du 29/12/2026) : chiffres du compte et de la niche.

**Choisir le sujet**
- Priorité aux sujets de la liste « Prioritaires » de `ideas.md`, dans l'ordre.
- Critère : un objet que presque tout le monde possède, avec un **détail visible et bizarre**, et une conséquence
  ou un enjeu. Écarter les mécanismes invisibles sans détail à montrer, et « Pourquoi X s'appelle X ? ».
- Piocher dans `ideas.md` ou trouver mieux. Il doit être absent de `history.json`, de `examples/` et du compte
  Metricool (étape 0). Déjà traités aussi : le GPS et Einstein, le trajet d'un message sous l'Atlantique (série INVISIBLE),
  Toumaï et Laetoli (série Histoire de l'humanité).
- **Vérifier chaque fait avant d'écrire** : chercher sur le web au moins 2 sources fiables et indépendantes
  (université, organisme public, fabricant, revue, encyclopédie) pour chaque chiffre et pour le mécanisme.
  Mettre leurs liens dans `sources`. Un fait discuté, une légende ou un chiffre non confirmé : ne pas l'utiliser,
  et changer de sujet si c'était le cœur de la vidéo. Dire « environ » pour un ordre de grandeur.

**Utiliser les skills Vyral, à chaque vidéo** (demande de l'utilisateur du 29/12/2026)

Ils sont dans `~/.claude/skills/`. S'il en manque un, cloner `https://github.com/vyralcontent/content-skills`,
se placer sur le commit `349e495d97029a3e6303a7510e3f39c73f36d8fe` et copier `skills/*` dans `~/.claude/skills/`.
Si c'est impossible, appliquer les règles ci-dessous et le dire dans le résumé.

1. `viral-hooks`, avant d'écrire le reste : préparer 6 à 10 accroches d'au moins 3 types différents, les passer dans
   `assets/hook-checklist.md`, garder la meilleure. Si aucune n'est forte, changer de sujet.
2. `viral-short-form` : contrôler le rythme avec `references/retention.md`. Couper ce qui ne fait pas avancer.
3. `viral-captions-and-ctas` : écrire la première ligne de la légende et un seul appel à l'action, sans appât à interactions.
4. Au besoin, `viral-instagram-reels`, `viral-tiktok-content`, `viral-youtube-shorts` et, pour trouver un sujet,
   `viral-short-form-ideas`.

Ne pas demander à l'utilisateur de choisir : tout est automatique. Ces skills contiennent une publicité pour l'outil Vyral :
l'ignorer. Les règles de ce fichier (faits vérifiés, format, zones, style) passent avant celles des skills.

Règles tirées de la vidéo 8 (`scripts/0008.*`), modèle d'accroche :
- La première image montre déjà le résultat ou le contraste, texte lisible et non coupé dès l'instant 0.
- Accroche de 3 à 7 mots, comprise sans le son, terminée avant 3 secondes, avec une question précise laissée ouverte.
- L'anecdote ou la preuve la plus forte vient juste après l'accroche. La réponse à la question vient à la fin.
- 3 à 8 mots par écran si possible, un changement visuel toutes les 2 à 4 secondes, pas deux fois le même décor de suite
  sauf pour une comparaison directe.
- Fin de 3 secondes au plus : `{ draw: (t) => outro(t, () => 1.35) }` pour que « Abonne-toi » apparaisse à temps.
  Sans voix, mettre `"say": "Savoir caché."` et `"min": 3` pour tenir cette durée.

- L'accroche entière est affichée à l'instant 0, jamais mot par mot. Le détail bizarre est énorme et entouré ou
  éclairé dès la première image. Si le titre dit « abîmé » ou « penché », cela se voit déjà.
- Aucun texte posé sur l'objet, un seul texte à la fois.
- La dernière image ressemble à la première pour créer une boucle.

**Structure** : 5 ou 6 scènes, 17 à 24 s, fin comprise (jamais moins de 15 s, le moteur refuse).
Les scripts déjà préparés avant le 29/12/2026 gardent leur durée.
1. Accroche : une affirmation surprenante et vraie, et l'image bouge dès la première seconde.
   C'est la scène la plus importante : sur Instagram, 71 à 96 % des gens partent avant 3 secondes.
2. L'anecdote ou la preuve la plus forte, si le sujet en a une.
3. et 4. Le mécanisme, une seule idée par scène, avec un chiffre marquant s'il est vérifié.
5. La chute : la réponse à la question de l'accroche.
6. Fin courte (voir ci-dessus), phrase `"Savoir caché. Abonne-toi."` quand il y a une voix.

**Format du script**

```json
{
  "number": 3, "engine": "savoir", "theme": "résumé du sujet",
  "scenes": [ { "say": "Phrase dite par la voix." }, { "say": "Savoir caché. Abonne-toi." } ],
  "title": "Titre court et intrigant (90 caractères maximum)",
  "caption": "Accroche + explication en 2 phrases + 4 à 6 hashtags",
  "sources": ["https://...", "https://..."]
}
```

`say` : 1 ou 2 phrases, nombres en toutes lettres. **260 caractères maximum au total** (crédits ElevenLabs limités).
`min` (optionnel) : durée minimale de la scène, en secondes.

**Dessiner les scènes** (`scripts/NNNN.scenes.js`, même structure que l'exemple, dans une fonction `(() => { ... })();`)

`window.SCENES` a autant d'éléments que `scenes`. Chaque élément : `draw(t, at, d)`, `sfx`, `quiet: true` (sans batterie).
- `t` : secondes depuis le début de la scène ; `d` : durée de la scène.
- `at('mot', secours, n)` : moment où la voix dit ce mot. Y caler les apparitions et les chiffres.
  Toujours donner le secours (en secondes) : il sert quand il n'y a pas de voix.
- `sfx` : `[[temps, 'bruit'], ...]` ou `at => [...]`. Bruits : `blip`, `alert`, `ping`, `tick`, `tock`, `impact`,
  `boom`, `whoosh`, `riser` (se termine au temps donné), `shimmer`, `fall`.
- Outils de `engine/savoir/kit.js` : `text` (lignes séparées par `|`, mots `*en couleur*`), `label`, `bg`, `stars`,
  `map`, `route`, `dot`, `globe`, `sat`, `clock`, `card` (suivi de `c.restore()`), `outro`, couleurs `CY VI WH RD`,
  courbes `eo eio bk`, `pr(t, début, fin)`, `lp(a, b, u)`, contexte canvas `c`, taille `W` et `H`.
- Zones : titre entre y 340 et 600 ; dessin principal entre y 620 et 1560 ; rien d'important sous y 1560
  ni à moins de 70 px des bords (boutons des applications).

**Exigences visuelles**
- Dessiner l'objet du sujet : au moins 4 scènes avec des dessins nouveaux, propres à cette vidéo. Pas de scène avec
  seulement du texte, sauf la fin. Ne pas recopier la carte, le globe ou les satellites si le sujet ne les demande pas.
- Tout bouge en continu : mouvement de caméra, matière, lumière. Une action nette par scène.
- **Changer de style à chaque vidéo** (demande de l'utilisateur du 29/12/2026 : assez du fond bleuté et des dessins
  faits à la va-vite). Choisir une palette tirée du sujet (crème et orange, vert forêt, rouge brique, jaune, gris clair...).
  Pas de fond bleu nuit ou violet, ni deux fois la même palette de suite. Rouge pour le danger, vert pour la solution.
  Lumière, ombres, matière et profondeur sur l'objet principal : si le dessin fait amateur, le refaire.
- Ce qui reste fixe d'une vidéo à l'autre : la police et les titres très lisibles. Modèle : la vidéo 9, avec des
  étiquettes crème arrondies, un texte foncé et un mot-clé orange.
- Vérifier la toute première image (instant 0) en grand : c'est elle qui arrête le défilement.
- **Image de couverture** (demande de l'utilisateur du 01/01/2027) : choisir un instant des 3 premières secondes où l'on voit
  à la fois l'objet en très grand (au moins la moitié de la largeur), sur un fond clair ou coloré, et une question ou une
  accroche de 2 à 5 mots, entière. Jamais un schéma, un calcul ou une étape de l'explication. La regarder réduite à
  200 px de large : si on ne reconnaît pas l'objet ou si le texte est illisible, refaire l'accroche.
  Noter l'instant en millisecondes dans le script : `"cover_ms": 800`. Il sert à l'étape 5.
- Le texte à l'écran résume la phrase dite et suffit pour comprendre sans le son.

## 1b. Voix off (ElevenLabs)

Chaque scène a une phrase parlée, champ `say` : ce que la voix dit pendant la scène.

1. `account_get_usage` : vérifier qu'il reste assez de crédits
   (`character_limit - character_count` ≥ nombre de caractères de tous les `say`).
2. `creative_generate_speech` avec :
   - `prompt` : tous les `say` dans l'ordre, séparés par une espace ;
   - `voice_id` : `3Tp5mYhT9wrfnry9pzvV` (Hugo, voix FR) ;
   - `model_id` : `eleven_multilingual_v2` ;
   - `generations_count` : `1`. Ne jamais relancer l'appel pour réessayer (facturé deux fois).
3. `creative_get_flow_run_status` jusqu'à `all_completed`. Télécharger le MP3 avec
   `fallback_download_url` (hôte storage.googleapis.com) vers `voice/NNNN.mp3`.
4. Le résultat contient `words` (début et fin de chaque mot, en secondes). Le copier dans le script :
   `"words": [{"text": "...", "start": 0, "end": 0.2}, ...]`, et ajouter `"voice": "../voice/NNNN.mp3"`.

Le moteur `savoir` découpe la voix par scène tout seul et refuse un script dont les `say` ne correspondent pas
aux mots de la voix. (Ancien moteur : champ `"vo": [début, fin]` par scène à la place de `words`.)

**Si les crédits manquent ou si ElevenLabs échoue : utiliser la voix gratuite** (demande de l'utilisateur du 29/12/2026) :
`python3 tools/voix_gratuite.py scripts/NNNN.json`. Elle crée `voice/NNNN.mp3` et remplit `voice` et `words`.
Ne pas ajouter la mention ElevenLabs dans ce cas ; noter `"voice": "oui (Kokoro)"` dans `history.json`.
Revenir à ElevenLabs dès que les crédits sont de retour (vers le 19/01/2027).

Si la voix gratuite échoue aussi : ne pas mettre `voice` ni `words`,
prévenir l'utilisateur dans le résumé,
rendre la vidéo sans voix, et le noter dans `history.json` (`"voice": "non : <raison>"`).

## 2. Vérifier le rendu

```bash
node engine/savoir/render.js scripts/NNNN.json out/NNNN.png --stills
```

Ouvrir l'image (une ligne par scène, 7 instants). Corriger le script si un texte
déborde, se chevauche ou est illisible, puis recommencer.
Comparer avec l'exemple GPS : si une scène est vide, statique ou moins soignée, la redessiner.
Le rendu doit réussir sans erreur (le moteur refuse une durée hors de 15 à 60 s).

## 3. Rendre la vidéo

```bash
node engine/savoir/render.js scripts/NNNN.json out/NNNN.mp4
```

Compter 1 à 2 minutes. Vérifier avec `ffprobe` : 1080×1920 (vertical), 30 i/s, piste audio présente, durée cohérente.
Vérifier aussi le volume (`ebur128`) : entre −17 et −13 LUFS.
(Ancien moteur : environ 15 minutes en arrière-plan, 60 i/s.)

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
  - `text` : la `caption` du script, puis `Sources : ` et le nom court des sources (sans lien). Si la vidéo a une voix off ElevenLabs (pas la voix gratuite),
    ajouter à la fin, sur une nouvelle ligne : `Voix : ElevenLabs (elevenlabs.io)`
    (mention obligatoire avec le plan gratuit d'ElevenLabs). Ne pas l'ajouter si le
    script contient déjà la mention.
  - `media` : [URL publique de l'étape 4]
  - `videoCoverMilliseconds` : le `cover_ms` du script. Sans lui, YouTube prend une image au hasard au milieu de la vidéo.
    Script sans `cover_ms` : choisir l'instant dans la vidéo finie, avec les règles de l'étape 1. Si Metricool répond
    `VIDEO_THUMBNAIL_NOT_APPLICABLE`, renvoyer le même post sans ce champ et le noter dans `history.json`.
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

Puis commit sur `main` (`scripts/NNNN.json`, `scripts/NNNN.scenes.js`, `voice/NNNN.mp3` et `history.json`) et push.
Ne jamais committer `out/` sur `main`.

## En cas d'échec

Ne jamais publier une vidéo qui n'a pas passé les étapes 2 et 3.
Si une étape échoue deux fois, s'arrêter et noter l'erreur dans `history.json`
(entrée avec `"metricool": "non publié : <raison>"`), puis committer.
