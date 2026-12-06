NOTE('tts', String.raw`
@1 1 Introduction à la synthèse vocale et à son évaluation
Cours de **Sébastien Le Maguer** (université d'Helsinki). Deux thèmes : la synthèse de la parole (**TTS**, text-to-speech) puis son évaluation.
Les numéros « x/109 » imprimés sur les diapos diffèrent des numéros de page du PDF utilisés ici.
@2 1 Point de départ
Intercalaire : informations préliminaires.
@3 2 Ce qu'attend l'enseignant
Deux séances : la TTS et son évaluation.
- **Pas** tout retenir.
- **Comprendre les problèmes** et **pourquoi les solutions proposées en sont**.
Il y a une logique dans l'histoire de la TTS : pour chaque méthode, retiens ce qu'elle résout et ce qu'elle laisse en suspens.
@4 1 Déroulement des séances
Ce n'est qu'une introduction : poser des questions, interrompre, discuter.
@5 1 Qu'est-ce que la parole ?
Intercalaire.
@6 2 La chaîne de la parole
Le cerveau du **locuteur** commande les poumons et le conduit vocal ; un signal **acoustique** voyage jusqu'à l'oreille puis au cerveau de l'**auditeur**.
La double flèche chez l'auditeur suggère qu'il mobilise sa propre expérience de la production pour comprendre (complément).
@7 2 La communication est aussi visuelle
On ajoute l'**œil** : l'auditeur voit les lèvres et le visage du locuteur, ce qui aide à comprendre.
@8 2 La chaîne avec une machine
Le locuteur devient un ordinateur : haut-parleur pour le son, écran pour le visuel.
Le « ? » : l'auditeur peut-il utiliser sa propre expérience de la production face à une voix artificielle ?
@9 2 Le modèle source/filtre : l'anatomie
Les poumons fournissent l'air ; les **cordes vocales** forment la **source** ; langue, palais, lèvres, dents et cavité nasale forment le **filtre**.
@10 3 Le modèle source/filtre de Fant (1960)
~~~
source :  signal périodique à F0   (voisé)
          ou bruit blanc           (non voisé)
              ↓  e(t)
filtre :  conduit vocal (paramètres spectraux)
              ↓  s(t)
          signal de parole
~~~
Un interrupteur choisit la source. Il suffit donc de F0, du voisement et des paramètres du filtre pour reconstruire la parole : c'est la base des **vocodeurs**.
! À savoir redessiner et expliquer.
@11 3 La source : F0
**F0** est la fréquence la plus basse produite ; en parole, le nombre de vibrations des cordes vocales par seconde.
- **Voisé** : F0 et ses **harmoniques** (multiples de F0).
- **Non voisé** : bruit blanc.
Elle porte une information sur le **message** (intonation interrogative) et sur le **locuteur** (genre, identité). La diapo signale que c'est une simplification.
@12 3 Le filtre : les formants
Le filtre modélise le conduit vocal. Il crée les **formants**, des fréquences de **résonance**, très liés aux voyelles (et qui influencent les consonnes).
Il porte l'information **phonétique** (quel son) et le **timbre** (qui parle).
! Résumé : source = mélodie ; filtre = identité du son.
@13 1 Où sont les formants ?
Diapo vide : la figure apparaît à l'étape suivante.
@14 3 Visualiser les formants
- À gauche : sur un spectre, les formants sont les **pics d'énergie**.
- En bas : sur un spectrogramme, ce sont les **bandes sombres horizontales** (surlignées en rouge).
- À droite : le trapèze des voyelles. **F1** suit surtout l'ouverture (voyelle basse = F1 élevé), **F2** la position avant/arrière (voyelle avant = F2 élevé).
@15 1 Vue d'ensemble
Intercalaire.
@16 3 Le problème de la synthèse vocale
~~~
un texte → [ système ] → un signal de parole
~~~
Tout le cours consiste à ouvrir cette boîte noire.
@17 3 La décomposition moderne
~~~
texte → modèle acoustique → spectrogramme → vocodeur → onde
~~~
- **Modèle acoustique** : du texte à une représentation acoustique.
- **Vocodeur** : de cette représentation à la forme d'onde.
@18 1 Pourquoi synthétiser la parole ?
Question ouverte à la discussion ; la réponse est à la diapo suivante.
@19 1 Les usages
| Interfaces vocales (VUI) | assistants, robots, GPS
| Accessibilité | lecture d'écran, voix de substitution (Stephen Hawking)
| Science de la parole | tester des hypothèses sur la production et la perception
| Divertissement | jeux, livres audio
@20 2 La frise chronologique
| 1791 | von Kempelen, machine mécanique
| 1939 | VODER (Dudley)
| 1960-1980 | synthèse par formants (Klatt)
| 1988-1996 | concaténation puis sélection d'unités
| 2002 | synthèse HMM (HTS)
| 2013 | modèles acoustiques DNN
| 2016 | WaveNet
| 2017-2018 | Tacotron, Tacotron 2
| 2019-2021 | FastSpeech, FastPitch, VITS
| 2023 | VALL-E, modèles sur codes audio
L'ordre des méthodes importe plus que les dates exactes.
@21 1 Les débuts
Intercalaire : les machines avant l'ordinateur.
@22 1 La machine de von Kempelen
Premier traité sur la production mécanique de la parole (la diapo indique 1789) et première machine parlante : un soufflet pour les poumons, une anche pour les cordes vocales, une chambre déformée à la main pour la bouche.
Les vidéos sous cette note montrent la machine et un exemple de synthèse articulatoire.
@23 1 Le VODER (1939)
Première synthèse **électrique** de la parole humaine, par Homer Dudley aux Bell Labs, basée sur le **vocodeur** (voice coder). Un opérateur jouait de la machine comme d'un orgue : voir la vidéo.
@24 1 Pattern Playback (1950)
Frank Cooper, laboratoires Haskins : la machine **transforme un spectrogramme dessiné en son**. Elle servait à étudier la **perception** de la parole.
@25 1 PAT et OVE : synthèse par formants
- **PAT** (1953), Walter Lawrence.
- **OVE**, Gunnar Fant.
On produit les formants électroniquement, selon le modèle **source/filtre**. Les extraits audio sont dans le PDF d'origine.
@26 2 De la machine électrique à l'ordinateur
- Les algorithmes remplacent l'opérateur humain.
- Le numérique remplace l'analogique.
- Surtout : on **utilise des données**.
Conséquence : les appareils parlants se multiplient.
@27 3 La synthèse par concaténation
On dispose d'un **dictionnaire d'unités** enregistrées qu'on met bout à bout.
L'unité de base est le **diphone** : du milieu d'un phone au milieu du suivant. Il contient la **transition** entre les deux sons, donc la coarticulation, et on coupe dans une zone stable (complément).
@28 3 La synthèse par diphones
~~~
1. texte → suite d'étiquettes de diphones
2. recherche des diphones correspondants
3. concaténation
4. retouche par traitement du signal (F0, durées)
~~~
Système de référence : **MBROLA**. Un seul exemplaire par diphone : intelligible, mais peu naturel.
@29 2 La synthèse à partir de corpus
Intercalaire : le grand tournant, apprendre à partir de données.
@30 3 Qu'est-ce qu'un corpus ?
Un long flux de parole avec le texte correspondant, **aligné**.
- La « connaissance » est dans le corpus : sa **conception** est cruciale.
- Question centrale : comment gérer la **variabilité** de la parole ?
@31 3 Le schéma de la TTS sur corpus
## Hors ligne
~~~
corpus → signal → paramètres acoustiques  ┐
       → texte  → NLP → description ling. ┴→ apprentissage → modèles
~~~
## En ligne
~~~
texte → NLP → description ling. → génération (modèles) → paramètres → rendu → son
~~~
! Schéma central du cours : savoir le redessiner et distinguer les deux phases.
@32 2 Ce qu'on cherche à résoudre
- **Hypothèse** : les données contiennent tout ce qu'il faut.
- **But** : **généraliser** suffisamment pour produire des phrases jamais enregistrées.
- Outils : expertise (linguistique, signal), algorithmes, matériel.
@33 3 La sélection d'unités : l'idée
On passe d'un dictionnaire (un exemplaire) à un **continuum** d'unités (de nombreux exemplaires).
- Lequel est le **meilleur** pour ce contexte ?
- Lesquels s'**enchaînent** le mieux ?
## Les coûts (complément)
Hunt et Black (1996) minimisent la somme d'un **coût cible** (l'unité ressemble-t-elle à ce qu'on veut ?) et d'un **coût de concaténation** (la jointure s'entend-elle ?), avec l'algorithme de **Viterbi**.
@34 3 La sélection d'unités : l'architecture
Même schéma que la p.31, mais :
- hors ligne, on construit une **base d'unités annotées** (pas des modèles) ;
- en ligne : NLP → **sélection** → suite d'unités → post-traitement.
Le signal produit est de la vraie parole enregistrée.
@35 3 La synthèse paramétrique par HMM
Intercalaire. Ici on ne recolle plus des morceaux de signal : on **modélise des paramètres** puis on reconstruit le son.
@36 3 Le problème à résoudre
Relier deux échelles de temps différentes :
- l'échelle **linguistique** (phones et contexte), de durée **variable** ;
- les **trames** acoustiques, à cadence **fixe**.
La synthèse HMM est étudiée parce qu'elle a posé les fondations de la TTS moderne.
@37 2 L'excitation mixte
Un son réel n'est pas purement voisé ou non voisé. On **mélange** le signal périodique et le bruit par bandes de fréquences, dosés par l'**apériodicité** (ap).
Vocodeurs : **STRAIGHT** (longtemps la référence, Matlab) et **WORLD** (libre, le plus utilisé).
@38 2 Des MFCC au spectre
- Le spectre complet (1024 points) coûte cher : on le compresse en environ 40 **MFCC** (coefficients cepstraux sur échelle mel).
- Mais pour produire le son, il faut **reconstruire** le spectre.
- Filtre **MLSA** : reconstruction précise (erreur maximale 0,24 dB) et stable.
@39 3 La parole n'est pas statique
On ajoute aux coefficients C leurs dérivées :
~~~
O = W · C = [ C, Δ, Δ² ]

Δ  : « vitesse »       Δ² : « accélération »
W  : matrice de fenêtrage     O : observations
~~~
Cela impose des **trajectoires lisses** à la génération, en tenant compte du contexte local. Sans cela, on obtient des paliers qui s'entendent.
@40 2 Le problème de F0
F0 n'existe que sur les sons voisés (courbe bleue interrompue). On travaille sur **log F0** :
| voisé | log(F0)
| non voisé | log 0 n'existe pas : valeur conventionnelle −1e10
@41 2 Retour au problème
Avec la représentation acoustique en place, il reste le « ? » : comment passer de l'échelle linguistique aux trames ?
@42 2 Quels problèmes reste-t-il ?
Cinq minutes de discussion : essaie de les trouver avant de lire la suite.
@43 3 Les quatre problèmes de la synthèse
| **Abstraction** | extraire la « connaissance » des données
| **Représentation des paramètres** | traiter des données hétérogènes
| **Alignement de séquences** | phones contre trames
| **Parcimonie des données** | le corpus ne contient pas tous les cas
! Très bon sujet d'examen : pour chaque problème, la solution HMM (gaussiennes, MSD, HMM, arbres de décision).
@44 2 Abstraction et représentation
On modélise les paramètres par des **gaussiennes**, ou un mélange (GMM) :
~~~
Σ ω_i × N(µ_i, Σ_i)
~~~
Pour F0, la distribution **multi-espace (MSD)** gère voisé et non voisé : gaussienne si voisé, F0 = 0 sinon, et un poids donne la probabilité que la trame soit voisée.
@45 2 Qu'est-ce qu'un HMM ?
Expliqué au tableau. Rappel (complément) : un modèle de Markov caché a des **états cachés**, des probabilités de **transition** entre états et des probabilités d'**émission** des observations.
@46 3 Les HMM pour la parole
- Modèle **gauche-droite sans saut** (le temps ne recule pas).
- **Un HMM par phone** ; une phrase de N phones est la concaténation de N HMM.
- **Observé** : l'acoustique. **Caché** : la configuration articulatoire.
- Le HMM sert d'**horloge** pour synchroniser texte et trames.
@47 1 La question de la durée
Diapo vide avant l'animation.
@48 3 Le problème de la durée
Dans un HMM, la durée passée dans un état suit une loi **géométrique** :
~~~
P(X = k) = (1 − p)^(k−1) × p
~~~
Cette loi est maximale en k = 1 : à la génération, on obtiendrait **une seule trame par état**.
Solution : modéliser la durée explicitement par une **gaussienne** à la synthèse, avec des **HSMM** (semi-Markov) à l'apprentissage.
@49 3 La parcimonie des données
L'anglais utilise environ 53 descripteurs de contexte, l'allemand 70. Leurs combinaisons sont innombrables : la plupart n'apparaissent jamais dans le corpus, on ne peut pas les apprendre statistiquement.
@50 3 La solution : les arbres de décision
On pose des questions sur le contexte (« le phone courant est-il voisé ? », « le suivant est-il une voyelle ? »). Chaque feuille **regroupe des contextes proches** qui partagent une gaussienne.
Un contexte jamais vu aboutit quand même à une feuille.
Division et arrêt : critère **MDL** (longueur de description minimale, basé sur la variance).
@51 3 Synthèse HMM : les étiquettes
Étape 1 : le texte devient une suite d'**étiquettes en contexte** (« début-t-a », ..., « a-t-fin »).
@52 3 Synthèse HMM : les états
Étape 2 : chaque phone devient un HMM à plusieurs états ; on les met bout à bout.
@53 3 Synthèse HMM : les arbres
Étape 3 : pour chaque état, on parcourt les arbres de décision (un jeu par type de paramètre, les couleurs) qui fournissent ses **gaussiennes**.
@54 3 Synthèse HMM : les trajectoires
Étape 4 : les durées fixent le nombre de trames par état. Les rectangles gris figurent moyenne et variance ; la courbe rouge est la **trajectoire lisse** la plus probable, obtenue grâce aux Δ et Δ².
@55 3 Synthèse HMM : plusieurs paramètres
Une seconde trajectoire (pointillés bleus) s'ajoute : chaque paramètre acoustique est généré de la même façon.
@56 3 Synthèse HMM : le signal
Étape 5 : le **vocodeur** transforme les trajectoires en forme d'onde.
~~~
texte → étiquettes → arbres → gaussiennes + durées → trajectoires → vocodeur
~~~
@57 3 Sélection d'unités contre HMM
| | Sélection d'unités | Paramétrique HMM
| Signal | réutilise les enregistrements | reconstruit à partir de paramètres
| Mémoire | lourde (Go) | légère (Ko, Mo)
| Corpus | conception cruciale | tolère des erreurs
| Souplesse | rigide | flexible
| Qualité | haute, avec des accrocs | son étouffé ou bourdonnant
! Tableau à connaître.
@58 2 La synthèse hybride
Longtemps les **meilleurs systèmes** : le modèle paramétrique **guide** la sélection d'unités.
- F0 et durées prédites utilisées comme **coût cible** ;
- vraisemblance HMM utilisée comme coût ;
- lissage probabiliste de la fonction de coût.
@59 2 La synthèse paramétrique par réseaux profonds
Intercalaire : on remplace des briques du système HMM par des réseaux de neurones (**DNN**).
@60 1 La frise, à nouveau
On arrive en 2013, avec les modèles acoustiques neuronaux.
`);
NOTE('tts', String.raw`
@61 1 Les problèmes de la synthèse HMM
Diapo vide avant l'animation. Quelles sont les faiblesses des arbres de décision ?
@62 3 Les limites des arbres de décision
- **Représentation discrète** : il faut quantifier les valeurs continues, avec quelle finesse ?
- **Frontières strictes** : chaque élément tombe dans **un seul** groupe.
- Les relations **non linéaires** sont mal gérées.
- **Passage à l'échelle** : certains descripteurs n'influencent presque pas les modèles.
@63 3 Le premier pipeline à DNN
~~~
texte → analyse → descripteurs + durée + position de la trame
      → DNN → statistiques acoustiques (moyenne, variance)
      → génération de paramètres → vocodeur → parole
~~~
**Le réseau remplace les arbres de décision.** Le reste de la chaîne ressemble au système HMM. Il traite une trame à la fois.
@64 2 Les entrées du réseau
- HMM : descripteurs discrets (oui/non, catégories).
- DNN : uniquement des valeurs **binaires ou numériques**, éventuellement continues.
- Conversion : positions ramenées à une valeur normalisée, catégories codées en **one-hot** (un seul 1 parmi des 0).
Ce traitement s'appelle la **normalisation**.
@65 2 La durée dans les systèmes neuronaux
| HMM | un état = une partie de phone
| DNN, 1re génération | les HMM prédisent la durée ; on donne au réseau le numéro d'état et la position de la trame
| DNN suivants | un **réseau de durée** dédié, entraîné sur un **alignement forcé**
La raison reste la même : le phone n'est pas une unité idéale pour capturer les trajectoires.
@66 2 Les trajectoires avec les réseaux récurrents
La matrice de fenêtrage (Δ, Δ²) ne capture que des dépendances **courtes**.
Les réseaux récurrents (**LSTM, GRU, BiLSTM**) gèrent des dépendances **longues** et donnent de meilleurs résultats.
@67 1 Comparaison HMM et DNN
Retiens la tendance plutôt que le tableau :
- les DNN donnent une **meilleure qualité**, avec une représentation **distribuée** ;
- ils sont plus lents et **plus difficiles à déboguer** ;
- LSTM unidirectionnel : faible latence ; bidirectionnel : forte latence (il lui faut le futur).
BP = rétropropagation, BPTT = rétropropagation à travers le temps.
@68 3 Premier verrou : produire le signal avec un réseau
Intercalaire. Jusqu'ici, le son sortait d'un vocodeur de traitement du signal, qui limitait la qualité.
@69 2 Où en est-on ?
Le schéma sur corpus : les réseaux ont remplacé les modèles ; le bloc **Rendering** (rendu) reste à améliorer.
@70 3 WaveNet
Adaptation à l'audio d'un modèle d'images (PixelCNN).
- Prédit **directement les échantillons** du signal.
- **Auto-régressif** : chaque échantillon dépend des précédents.
- **Très lent** (la diapo cite 90 minutes pour 1 seconde à l'origine).
- Première version : entrées = phonèmes + F0.
Question posée : quel bloc remplace-t-il aujourd'hui ? Réponse p.81.
@71 3 WaveNet : les trois contraintes
| **Quantification µ-law** | 65 536 valeurs possibles réduites à **256**
| **Causalité** | un échantillon ne dépend que du passé
| **Hiérarchie** | dépendances à plusieurs échelles de temps
La loi µ est logarithmique : plus précise pour les faibles amplitudes (complément).
@72 3 Les convolutions dilatées
Chaque couche saute de plus en plus d'échantillons : dilatations **1, 2, 4, 8**.
Le **champ réceptif** (nombre d'échantillons passés vus) double à chaque couche : il croît **exponentiellement** avec la profondeur, ici 16 échantillons avec 4 couches.
@73 2 WaveNet pas à pas : le signal
Un extrait de 500 ms. WaveNet le produit échantillon par échantillon.
@74 2 WaveNet pas à pas : le contexte
Zoom sur 0,18 ms : les points bleus sont les échantillons passés, le point orange celui à prédire.
@75 2 WaveNet pas à pas : le réseau
Les convolutions dilatées combinent les échantillons passés pour prédire le suivant, qui est ensuite réinjecté en entrée.
@76 2 WaveNet pas à pas : l'information linguistique
Le passé seul ne dit pas quoi prononcer. On indique la syllabe en cours (pi, maa, mi).
@77 2 WaveNet pas à pas : le conditionnement
Un tableau d'identifiants : la ligne de la syllabe courante est injectée dans les couches du réseau.
@78 2 WaveNet pas à pas : les vecteurs appris
Chaque ligne devient un **vecteur appris** (les couleurs), une représentation continue de l'unité.
@79 3 WaveNet : caractéristiques
- Apprentissage assez rapide.
- Génération **extrêmement lente**.
- Demande énormément de données.
- Utilisé comme **vocodeur neuronal** : l'entrée est un **mel-spectrogramme**, plus contraignant. C'est la grande raison du gain de qualité.
Cette diapo indique environ 90 s de calcul pour 1 s de son, la p.70 parle de 90 minutes : les ordres de grandeur diffèrent, retiens surtout « très lent ».
@80 2 Log-spectrogramme et log-mel-spectrogramme
En haut, fréquences en échelle linéaire ; en bas, échelle **mel**, qui imite l'oreille : fine dans les graves, grossière dans les aigus.
Elle compresse la représentation et met en valeur les zones utiles (harmoniques, formants).
@81 3 Où trouve-t-on WaveNet aujourd'hui ?
Il remplace le bloc **Rendering** : c'est un **vocodeur**.
@82 3 Les vocodeurs neuronaux
Un **vocodeur neuronal** est un réseau qui prend une représentation acoustique et produit la forme d'onde.
C'est la raison de la qualité actuelle de la TTS ; on les utilise aussi pour des analyses linguistiques.
@83 2 La famille des vocodeurs
| **Auto-régressifs** (lents) | WaveNet, WaveRNN, SampleRNN, LPCNet
| **Non auto-régressifs** (parallèles, rapides) | Parallel WaveNet, ClariNet, WaveGlow, Neural Source Filter, HiFi-GAN
La distinction compte plus que la liste.
@84 1 Neural Source Filter
Un vocodeur qui garde la structure **source/filtre** : un module source (sinusoïdes à F0 et bruit) puis un filtre neuronal (convolutions dilatées). Comparaison des spectres pour l'apprentissage.
@85 1 HiFi-GAN
Un vocodeur **adversarial** (GAN) : un **générateur** produit le signal, des **discriminateurs** (sur l'onde et sur le spectre mel) essaient de le distinguer du vrai.
@86 1 Comparaison de vocodeurs
Scores **MUSHRA** (0 à 100) avec intervalles de confiance.
La **référence** est près de 100, l'**ancre** vers 55, WaveNet parmi les meilleurs, et les méthodes sans apprentissage profond (vers 20 à 40) loin derrière.
@87 3 Deuxième verrou : supprimer le front-end
Intercalaire. Le **front-end** est l'analyse linguistique du texte.
@88 2 Où en est-on ?
Même schéma : il reste les blocs **NLP** écrits par des experts.
@89 2 Les prérequis
L'apprentissage profond sait désormais :
- générer la forme d'onde (vocodeurs neuronaux) ;
- représenter le texte (embeddings de mots ou de caractères) ;
- **aligner** deux séquences (attention).
@90 3 La conséquence logique
Prédire la parole **directement à partir du texte** : la synthèse « de bout en bout ».
@91 3 Tacotron
Modèle **séquence à séquence avec attention** : entrée en **caractères**, sortie en spectrogramme, puis reconstruction **Griffin-Lim**.
De gauche à droite : encodeur, attention, décodeur auto-régressif. CBHG est un bloc de convolutions et de couches récurrentes.
@92 3 Pourquoi cette architecture ?
But : **apprendre l'alignement** entre texte et signal.
| Brique classique | Dans Tacotron
| Front-end | **encodeur**
| Prédiction des durées | **attention**
| Modèle acoustique | **décodeur**
| Rendu | **Griffin-Lim**
! Cette correspondance est le point clé.
@93 3 Tacotron 2
Le décodeur prédit un **mel-spectrogramme**, transformé en son par un **vocodeur WaveNet**. L'attention tient compte de la position précédente (« location sensitive »), ce qui l'aide à avancer.
@94 3 Le problème de l'attention
Une bonne attention est une **diagonale** continue : on lit le texte dans l'ordre.
| À gauche | **saut** et arrêt prématuré
| Au milieu | **répétition**
| À droite | **marmonnement**
@95 2 Les conséquences de Tacotron
- Tout le monde a copié l'architecture.
- Point faible : l'attention ; **quand elle échoue, c'est grave**.
- Le couple source/filtre est remplacé par mel-spectrogramme + vocodeur neuronal.
- Les systèmes deviennent des **boîtes noires**.
@96 1 D'autres systèmes
Intercalaire.
@97 2 FastPitch : le principe
- **Contraindre** davantage le problème : on fournit l'**alignement** et la **hauteur** (pitch) à l'apprentissage.
- **Transformers** au lieu de réseaux récurrents : plus souples et **parallélisables**.
@98 2 FastPitch : l'architecture
~~~
texte → blocs Transformer → prédicteur de durée + prédicteur de pitch
      → répétition selon la durée → blocs Transformer → mel
~~~
**Non auto-régressif** : très efficace, et **contrôlable** puisqu'on peut modifier durées et hauteur. Corpus : 24 h.
@99 1 Matcha-TTS : le principe
L'encodeur prédit un spectrogramme grossier ; le décodeur le **raffine** au moment de la synthèse avec un **flow matching** continu.
@100 1 Matcha-TTS : l'architecture
Texte phonétisé, encodeur, prédicteur de durée, puis on part de **bruit** et un réseau le transforme progressivement en mel-spectrogramme.
@101 2 Pour aller plus loin
Intercalaire : les systèmes fondés sur des modèles de langue.
@102 3 VALL-E : les entrées et la sortie
- **Texte** à prononcer.
- Un enregistrement de **3 secondes** de la voix voulue.
Sortie : la phrase dite avec cette voix, sans réentraînement (**zero-shot**).
@103 3 VALL-E : l'intérieur
~~~
texte → phonèmes ─────────────┐
3 s d'audio → encodeur codec ──┴→ modèle de langue sur codes audio
                                 → nouveaux codes → décodeur codec → son
~~~
Un **codec neuronal** transforme le son en suite de codes discrets : la synthèse devient la **prédiction du token suivant**. Corpus : **60 000 h**.
@104 2 ParlerTTS
Un Transformer décodeur prédit des tokens audio quantifiés. La voix est pilotée par une **description écrite** (par exemple « femme, débit lent, son clair »). Corpus : 45 000 h.
@105 2 L'évaluation de la synthèse vocale
Intercalaire : début de la seconde partie.
@106 1 Qu'est-ce qu'évaluer ?
Diapo vide : réfléchis avant la réponse.
@107 2 Définitions
Évaluer, c'est porter un **jugement** sur la valeur de quelque chose.
- **Assessment** : **valider** un résultat attendu.
- **Evaluation** : **réfléchir** sur le résultat.
@108 1 Pourquoi évaluer ?
Diapo vide : les raisons suivent.
@109 3 Les raisons d'évaluer
- Éviter les **régressions** (qu'une nouvelle version soit pire).
- Confronter la synthèse à la **réalité**.
- **Localiser** les problèmes.
- **Comprendre** ce qui se passe.
@110 3 Les deux classes d'évaluation
| **Subjective** | des **participants humains** qualifient le signal
| **Instrumentale (objective)** | des **métriques** calculées quantifient sa « qualité »
@111 2 L'intelligibilité
Intercalaire : le premier et le plus important des problèmes.
@112 3 Qu'est-ce que l'intelligibilité ?
La parole est intelligible quand l'auditeur **comprend le message**.
Attention au **contexte**, qui permet de deviner : « Il était une... ». **Effet McGurk** : voir les lèvres modifie le son qu'on croit entendre.
@113 3 Les phrases sémantiquement imprévisibles (SUS)
Phrases à la **syntaxe correcte** mais au sens imprévisible (« A table eat the doctor ») : l'auditeur ne peut pas deviner.
~~~
1. l'auditeur écoute la phrase
2. il écrit ce qu'il a entendu (un joker pour un mot non compris)
3. on compare à l'original : WER (ou, plus rarement, PER)
~~~
@114 1 Mise en pratique
Trois systèmes à écouter et transcrire (l'audio est dans le PDF d'origine).
@115 1 Mise en pratique : système 1
Réponse : « When can things feel stones? »
@116 1 Mise en pratique : système 2
Réponse : « Cook an old joke beneath the party ».
@117 1 Mise en pratique : système 3
Réponse : « The court that argued solves the wheels. » Tu vois qu'on ne peut rien deviner.
@118 2 Mesurer l'intelligibilité automatiquement
On remplace l'auditeur par un système de **reconnaissance** (ASR), aujourd'hui souvent Whisper.
- C'est une mesure **relative** (pour comparer).
- Limite : les erreurs d'une machine ne sont pas celles d'un humain.
Le « problème » évoqué avec Whisper n'est pas détaillé sur la diapo.
@119 1 Au-delà de l'intelligibilité
Intercalaire.
@120 2 L'intelligibilité est-elle encore un problème ?
Oui, cela dépend :
- de l'**environnement** (bruit) ;
- de la **langue** (anglais contre langues peu dotées) ;
- du locuteur ou de l'auditeur : accent, âge, excitation.
`);
NOTE('tts', String.raw`
@121 3 Les trois axes d'évaluation
| **Intelligibilité** | comprend-on le message ?
| **Naturalité** | cela sonne-t-il comme un humain ?
| **Similarité** | cela ressemble-t-il à la voix visée ?
Les trois sont distincts : une voix peut être intelligible mais peu naturelle (complément).
@122 3 Les types d'évaluation
## Par rapport à la référence
- **Intrusive** : on dispose d'une référence.
- **Non intrusive** : pas de référence.
## Par rapport au système
- **Invasive** : on peut décomposer le système.
- **Non invasive** : boîte noire, on juge le signal final.
! Ne pas confondre intrusive (référence) et invasive (système).
@123 2 Que peut-on évaluer ?
- Prosodie **acoustique** : temps, ton, amplitude.
- Prosodie **symbolique** : accent de syllabe et de mot, mode de la phrase.
- **Prononciation**, y compris en contexte.
- Découpage et rythme.
- **Qualité de voix** (propre à la voix ou due au traitement ?).
- Discontinuités à la concaténation.
@124 3 Les anciennes métriques objectives
| Spectre | **MCD** (distorsion mel-cepstrale), RMSE, rapport signal sur bruit
| F0 | **RMSE** (Hz ou cents), taux d'erreur de voisement
| Apériodicité (BAP) | RMSE
| Durée | RMSE, débit
RMSE = racine de l'erreur quadratique moyenne. La diapo les qualifie de métriques anciennes et fausses.
@125 3 Pourquoi cela ne marche pas
- Il faut d'abord **aligner** les deux signaux, ce qui introduit des artefacts.
- Limite majeure : **différent ne veut pas forcément dire mauvais**. Une phrase peut être bien dite de plusieurs façons.
@126 2 L'évaluation subjective standard
Intercalaire.
@127 2 Avant de lancer un test
- Il implique des humains, il est donc **cher**.
- Le préparer très soigneusement : on ne pourra pas le refaire facilement.
- Faire attention à la **question posée** et aux **auditeurs visés**.
@128 3 La reproductibilité
Les résultats **doivent être reproductibles**. Décrire :
- l'**environnement** (casque ou haut-parleurs) ;
- le **protocole** : test, question, corpus, durée et pauses ;
- les **statistiques** : nombre d'auditeurs, experts ou non, intervalles de confiance.
@129 3 Le test ACR (MOS)
**Absolute Category Rating** : chaque stimulus reçoit une note de **1 (mauvais) à 5 (excellent)** ; la moyenne est le **MOS** (Mean Opinion Score).
- Ordre des systèmes et phrases **randomisé** (carré latin).
- La formulation de la question conditionne la réponse.
- L'échelle MOS **n'est pas linéaire**.
! Prudence dans les conclusions.
@130 3 Les tests de préférence AB et ABX
- **AB** : deux échantillons ; choix A, B ou aucune préférence.
- **ABX** : on ajoute une **référence** X.
Plus **discriminant** que l'ACR. Si on supprime « aucune préférence », il faut une analyse adaptée.
@131 3 MUSHRA
**Multiple Stimuli with Hidden Reference and Anchor** : on combine notation et préférence.
- Note continue de **0 à 100**, graduée tous les 20.
- Une **référence** annoncée, la même **cachée** (vérifie la cohérence de l'auditeur) et des **ancres** (repères de mauvaise qualité).
@132 1 L'interface MUSHRA
Plusieurs conditions notées sur le même écran avec des curseurs, de « mauvais » à « excellent ». Outil libre : webMUSHRA.
@133 3 MUSHRA : bilan
- Mélange notation et préférence.
- Mais **difficile pour l'auditeur**, et les petits écarts sont difficiles à interpréter.
| Test | Réponse
| ACR / MOS | une note de 1 à 5 par stimulus
| AB / ABX | un choix entre deux
| MUSHRA | des notes de 0 à 100 sur plusieurs à la fois
@134 2 Relier objectif et subjectif
Intercalaire.
@135 3 Subjectif contre objectif
- Subjectif : **cher** (humains, temps) ; une erreur de protocole oblige à recommencer avec **de nouveaux** participants.
- Objectif : peu coûteux mais naïf (une différence n'est pas une perte de qualité) et **mal corrélé à la perception**.
@136 2 Prédire la note subjective
**PESQ, POLQA, ViSQOL**, conçus pour évaluer le codage de la parole. Appliqués à la synthèse, les trois **saturent** à cause des artefacts et des différences. Est-ce même pertinent ?
@137 2 La prédiction par apprentissage profond
**AutoMOS, MOSNet** : un réseau prédit la note. Corrélation jusqu'à **0,96**, mais pas assez mûr pour remplacer les humains. Que signifie une note donnée par une machine ?
@138 2 Au-delà des protocoles standards
Intercalaire.
@139 3 Le problème de l'ACR
« Absolu » : vraiment ? Le graphique montre des notes de naturalité très **dispersées** selon les systèmes (boîtes à moustaches). La note d'un système dépend aussi des **autres systèmes** présents dans le test (complément).
@140 2 Exercice : que signifie cette annonce ?
Annonce : WaveNet réduit de plus de 50 % l'écart avec la voix humaine (MOS, plus de 500 notes, 100 phrases). En anglais : 4,21 contre 4,55 pour l'humain, le meilleur système précédent étant à 3,86.
## Critiques à formuler (complément)
- Un « pourcentage d'écart » suppose une échelle linéaire, ce que le MOS n'est pas.
- Qui sont les auditeurs, et combien ?
- Quelles phrases, quelle question ?
- Pas d'intervalles de confiance sur le graphique.
@141 2 Naturalité contre adéquation
L'**adéquation** (appropriateness) tient compte explicitement du **contexte**. Le graphique montre que le MOS change selon qu'on présente une phrase isolée, un paragraphe ou une paire contexte-stimulus.
@142 2 Le MOS prosodique
~~~
1. écouter, puis cliquer sur les mots dont l'intonation est fautive
2. donner une note MOS
3. indiquer les types d'erreur (saut de hauteur, pause bizarre...)
~~~
On obtient un **diagnostic**, pas seulement une note.
@143 2 Mesurer plutôt que demander
Intercalaire.
@144 2 L'analyse comportementale
On donne une **tâche** au participant et on mesure l'effet de la voix : temps de réaction, réussite ou échec. Exemples : hésitations, interaction en « magicien d'Oz » (un humain simule la machine).
@145 2 La pupillométrie
La pupille se dilate avec la **charge cognitive** : une voix plus fatigante à comprendre se mesure ainsi.
@146 2 L'électroencéphalographie (EEG)
On enregistre l'activité cérébrale pendant l'écoute et on l'analyse par bandes de fréquences (gamma, bêta, alpha, thêta).
@147 2 Le Blizzard Challenge
Intercalaire.
@148 2 Le principe du challenge
- Campagne annuelle depuis **2005**, avec universités et entreprises.
- Systèmes paramétriques, à sélection d'unités, hybrides.
- On privilégie l'**analyse et l'échange** plus que le classement ; les résultats sont **anonymisés**.
@149 1 Tendances 2020 : les systèmes
Sur le chinois (mandarin et shanghaïen) : surtout du **séquence à séquence** (Tacotron) avec des **vocodeurs neuronaux** (WaveNet, WaveRNN, LPCNet).
@150 1 Tendances 2020 : les résultats
À gauche, MOS de naturalité ; à droite, taux d'erreur sur le pinyin (intelligibilité), systèmes anonymisés.
@151 2 Des pistes pour l'évaluation
Intercalaire.
@152 3 Les limites actuelles
L'évaluation **n'est pas un problème résolu** :
- on ne sait pas interpréter les scores ;
- ni où concentrer l'analyse, ni parfois quoi analyser.
Il y a des mésusages, comme la **course aux métriques** (un gain de 0,08 de MOS présenté comme un progrès).
@153 1 Les sciences de la parole
Comparaison des voyelles (nuages F1/F2) entre voix naturelle et systèmes : l'analyse phonétique montre où la synthèse s'écarte du réel.
@154 1 S'inspirer d'autres domaines
Réfléchir aux usages de la synthèse et inverser le raisonnement : qu'apprend-on de l'application ?
@155 2 Questionner la parole synthétique
Intercalaire : les enjeux éthiques.
@156 2 « Mieux » est-il une bonne chose ?
Question posée avant les exemples.
@157 2 Un problème évident : les deepfakes
Des voix réalistes permettent la désinformation, en particulier en période électorale.
@158 2 Un autre : l'empreinte carbone
Entraîner un grand modèle d'IA peut émettre autant de carbone que plusieurs voitures sur toute leur vie, selon l'article cité.
@159 2 Moins évident : le biais de genre
Rapport « I'd blush if I could » : les assistants à voix féminine et docile entretiennent des stéréotypes.
@160 2 Encore moins évident : les accents
Une technologie qui « supprime » les accents pose une question de discrimination et d'effacement des identités.
@161 1 Quelle est la question ?
Premier cas : écoute la voix seule (audio dans le PDF d'origine).
@162 1 La même voix, deux apparences
Imaginée avec un visage humain ou avec un robot, la même voix n'est pas jugée pareil.
@163 2 La question dépend de la situation
Deux cas : ce qu'on demande à l'auditeur doit tenir compte de **qui est censé parler**.
@164 1 La conception de voix
Peut-on transmettre davantage que des mots ? Exemple cité : la « Voix » dans le film Dune de Denis Villeneuve.
@165 1 Bibliographie (1/15)
Références par ordre alphabétique ; chaque entrée indique les pages du cours qui la citent. Ici : **WaveNet**, test **SUS** (Benoît).
@166 1 Bibliographie (2/15)
Test ABX (Clark), évaluation en contexte, limites de la concaténation, **Fant** et le modèle source/filtre.
@167 1 Bibliographie (3/15)
Pupillométrie (Govender), MOS prosodique, empreinte carbone.
@168 1 Bibliographie (4/15)
Durées par DNN, ViSQOL, prédiction de qualité.
@169 1 Bibliographie (5/15)
**Sélection d'unités** (Hunt et Black), filtre MLSA, normes ITU : ACR, **MUSHRA**, PESQ.
@170 1 Bibliographie (6/15)
WaveRNN, STRAIGHT, **FastPitch**, MOSNet.
@171 1 Bibliographie (7/15)
HMM avec paramètres dynamiques, SampleRNN, **Matcha-TTS**.
@172 1 Bibliographie (8/15)
Vocodeur **WORLD**, évaluation en contexte, Parallel WaveNet.
@173 1 Bibliographie (9/15)
EEG, AutoMOS, ClariNet, WaveGlow.
@174 1 Bibliographie (10/15)
Premier système à sélection d'unités (Sagisaka), **Tacotron 2** (Shen).
@175 1 Bibliographie (11/15)
Arbres et critère MDL, HiFi-GAN, génération des trajectoires HMM, MSD.
@176 1 Bibliographie (12/15)
Erreurs d'attention, LPCNet, intelligibilité par ASR, bilan de l'évaluation (Wagner), article clé à lire.
@177 1 Bibliographie (13/15)
**VALL-E**, **Tacotron**, critique sur le nombre d'auditeurs (Wester).
@178 1 Bibliographie (14/15)
Durées HMM, arbres de décision (Young), synthèse paramétrique (Zen), passage aux DNN.
@179 1 Bibliographie (15/15)
Système HMM de Nitech, HSMM, Blizzard Challenge 2020.
`);
