NOTE('mt', String.raw`
@1 1 Traduction automatique : page de titre
Cours de **Jonathan Chevelu**, dans le module de traitement automatique de la parole et du langage (ENSSAT Lannion).
La traduction automatique (**TA**, en anglais MT : machine translation) est un bon résumé de l'histoire du TAL : on y passe des règles écrites à la main aux statistiques, puis aux réseaux de neurones.
@2 2 Organisation du cours
- 4 h de cours magistral.
- 6 h de TP en C++ : **distance de Levenshtein**, puis **décodage de Viterbi**.
- **Examen écrit**, commun à tout le module.
Les deux TP correspondent à deux algorithmes du cours (p.30-39 et p.87-105) : il faut savoir les dérouler à la main.
@3 1 Plan du cours
- Introduction : histoire et difficultés.
- Évaluation : comment mesurer la qualité.
- Approches à règles (expertes).
- Approches statistiques.
- Approches neuronales.
- Conclusion et perspectives.
@4 1 Plan : l'introduction
L'introduction a deux volets : l'**histoire** de la traduction automatique et les **défis** qui la rendent difficile.
@5 2 Qu'est-ce que la traduction automatique ?
À partir d'un texte dans une **langue source**, produire un texte dans une **langue cible** qui a le **même sens**.
En français on dit **TA**, en anglais **MT**.
@6 2 La définition, mot par mot
La même définition, avec les quatre points importants en rouge :
- **texte naturel** : un texte écrit par des humains, avec ses ambiguïtés et ses fautes, pas un langage formel ;
- **langue source** : la langue de départ ;
- **langue cible** : la langue d'arrivée ;
- **même sens** : on conserve la signification, pas la forme mot à mot.
@7 1 Plan : l'histoire
On commence par l'histoire. Elle suit une succession d'espoirs et de déceptions, et les idées anciennes reviennent régulièrement.
@8 1 Les pionniers (1933-1955)
- **1933** : brevets d'Artsrouni (France) et de Trojanskij (Russie) pour des dictionnaires mécaniques multilingues ; Trojanskij code les fonctions grammaticales avec des symboles tirés de l'espéranto.
- **1947** : premières propositions d'utiliser un ordinateur (Booth, Weaver).
- **1949** : le **mémorandum de Weaver** lance la recherche aux États-Unis.
- **1952** : première conférence de TA (MIT).
- **1954** : premier démonstrateur (IBM et université de Georgetown).
@9 3 Les quatre idées de Weaver
## Les idées
- **Universaux du langage** : au lieu de crier d'une tour fermée à l'autre, descendre jusqu'à la base commune de la communication humaine.
- **Cryptographie** : un texte russe serait de l'anglais codé avec d'étranges symboles, qu'il suffit de décoder.
- **Sens et contexte** : pour comprendre un mot, regarder aussi les N mots de chaque côté.
- **Logique** : les réseaux de neurones formels de McCulloch et Pitts (1943).
Essaie de deviner à quelle approche moderne chacune correspond avant de passer à la diapo suivante.
@10 3 Les idées de Weaver et la suite du cours
| Idée de 1949 | Ce qu'elle devient
| Universaux du langage | **interlingua**, TA à règles
| Cryptographie | **canal bruité**, TA statistique
| Contexte de N mots | **modèles de langue**, **attention**
| Logique et neurones | **TA neuronale**
@11 3 En 1949, tout le cours est déjà là
Le message de la diapo : les quatre grandes familles de ce cours étaient en germe dès 1949. Il a fallu les **données** et la **puissance de calcul** pour les rendre praticables (complément).
La conclusion du cours y revient p.137.
@12 2 De l'espoir à la désillusion (1956-1966)
- Années 1950 : développement des trois approches à règles (**directe, transfert, interlingua**), surtout entre russe et anglais (guerre froide), et naissance de la **linguistique computationnelle**.
- **1966, rapport ALPAC** : la TA est plus lente, moins précise et deux fois plus chère qu'un traducteur humain ; aucune perspective proche de TA utile.
Conséquence (complément) : les financements américains s'effondrent.
@13 1 La décennie calme (1967-1976)
- La recherche continue surtout au Canada et en Europe.
- Elle porte sur le **transfert** et l'**interlingua**.
- Les outils d'analyse linguistique sont le **goulot d'étranglement** : on ne sait pas analyser les phrases assez bien.
- Des doutes apparaissent sur l'interlingua.
@14 1 Systèmes commerciaux et reprise (1976-1988)
- **1968** : fondation de **Systran**.
- Années 1970 : premiers systèmes commerciaux viables (directs ou à transfert), avec des **langues contrôlées** (Xerox) : on limite le vocabulaire et les tournures des textes à traduire.
- Années 1980 : gros effort japonais.
- **1981** : premières approches **sur corpus** (Nagao) et premiers outils d'aide à la traduction sur micro-ordinateur.
@15 2 Experts contre statistiques (1988-2010)
- **1988** : **modèles IBM** (Brown et al.).
- Les approches sur corpus gagnent du terrain : des modèles de **mots** aux modèles de **segments** (phrase-based), puis aux arbres syntaxiques.
- Apparition de la traduction de la parole et des outils en ligne.
- **2002** : métrique **BLEU**.
- Les approches statistiques l'emportent auprès du public ; on étudie des systèmes hybrides.
@16 2 L'arrivée des réseaux de neurones (2010 à aujourd'hui)
| 2003 | modèle de langue neuronal (Bengio)
| 2014 | architecture **encodeur-décodeur** (Cho)
| 2017 | **Transformer**, « Attention Is All You Need » (Vaswani)
| 2017 | TA multilingue et **zero-shot** : traduire une paire jamais vue
| 2018 | modèles de langue pré-entraînés (Devlin, BERT)
| 2020 | les **grands modèles de langue** traduisent sans avoir été entraînés pour ça
@17 1 Plan : les défis
On passe aux raisons pour lesquelles traduire est difficile : ambiguïtés, expressions figées, syntaxe, sémantique, contexte, génération.
@18 3 Les ambiguïtés, à tous les niveaux
## À l'analyse du texte source
- Lexicale : « to cry » = pleurer ou crier ?
- Structurelle : « he saw her shaking hands » = il l'a vue serrer des mains, ou il a vu ses mains trembler.
## Au transfert entre langues
- Choix lexical : « to know » = connaître ou savoir ?
- Choix de structure : « He likes to swim » devient « Er schwimmt gern » (l'idée d'aimer passe dans un adverbe).
## À la génération
- Choix lexical : « grand » = big, large ou great ?
- Ordre des mots : « ses mains tremblantes » donne « her shaking hands ».
! Une question classique : citer un exemple d'ambiguïté pour chacune des trois étapes (analyse, transfert, génération).
@19 2 Les expressions multi-mots : quatre types
Certains groupes de mots demandent leur propre traduction.
| Type | Exemple
| **Composé** | pomme de terre = potato
| **Collocation** | prendre une décision = make a decision (pas « take »)
| **Idiome** | ne pas être aux pièces = there is no rush
| **Métaphore** | le pied de la montagne = the foot of the mountain
Les repérer est un problème pour toutes les applications de TAL.
@20 2 Comment traiter ces expressions
- **Composés** : à traduire comme une seule unité. Mettre « light bulb » au dictionnaire donne « ampoule » et évite « bulbe léger ».
- **Collocations** : chaque mot se traduit, mais le mot principal impose son partenaire : « heavy smoker » = **gros** fumeur.
- **Idiomes** : sens non littéral, à mémoriser, avec des variantes (« to cry one's heart out » = pleurer à chaudes larmes).
- Certaines **métaphores** se traitent pareil : « leg of the table » = pied de table.
@21 2 Il faut une analyse syntaxique
- **Découper en groupes** avant tout : « To lift the well water » doit se lire « faire monter [l'eau du puits] », pas « [le puits] [la pression d'eau] ».
- **Connaître les relations grammaticales** : « I know his brother » = je **connais** ; « I know what he said » = je **sais**.
- **Transformer la structure** : « blue bike » = vélo bleu ; déplacements entre langues SVO (sujet-verbe-objet) et SOV.
- **Trouver les relations profondes** : dans « John persuaded Mary to visit his father », c'est **Mary** qui visite ; avec « promised », c'est **John**.
@22 2 Les rôles sémantiques
Un **rôle sémantique** est le rôle joué par un groupe nominal par rapport au verbe. La préposition « with » en couvre ici trois :
| ...with a corkscrew | instrument
| ...with difficulty | manière
| ...with the meal | accompagnement
Le français « avec » a la même ambiguïté : le mot à mot marche par chance. Le russe, lui, marque les trois rôles différemment.
@23 2 Rôles stables, fonctions variables
- Les **rôles** (cause, patient...) sont stables d'une langue à l'autre ; les **fonctions syntaxiques** (sujet, objet) ne le sont pas.
- « The earthquake destroyed the buildings » devient naturellement en japonais « à cause du séisme, les bâtiments se sont effondrés » : la cause n'est plus sujet.
- Les mots portent des **traits sémantiques** : en allemand, un humain « isst » (essen) mais un singe « frisst » (fressen).
@24 2 Il faut le contexte et des connaissances
- Choix lexical : « elle regarde la glace » = ice, mirror ou ice cream.
- Portée d'un adjectif : « pregnant women and children » ne veut pas dire que les enfants sont enceintes (**connaissance du monde**).
- Rattachement d'une relative : « the book I sent to Mary » : envoyé à Mary, ou mentionné à Mary ?
- Temps : « We will meet the man you told us about yesterday / tomorrow » : le mot change ce à quoi l'adverbe se rapporte.
@25 3 La génération : adéquation contre fluidité
Une bonne traduction doit se lire comme si elle avait été écrite directement dans la langue cible (pas de **calques**).
- Compromis entre **adéquation** (fidélité au sens) et **fluidité** (naturel).
- Trop littéral : « Beaucoup de notre débat est basé... »
- Le même adjectif se traduit selon le nom : rapid development, swift progress, fast access, rapid response.
- Chaque langue a ses préférences de style (passif anglais contre « Nous présentons... »).
@26 1 Tâches liées
La TA s'appuie sur d'autres tâches du TAL :
- identification de la langue ;
- normalisation du texte (nombres, abréviations...) ;
- reconnaissance d'**entités nommées** (personnes, lieux) ;
- étiquetage **morphosyntaxique** (part of speech) ;
- analyse en dépendances ou en constituants ;
- analyse sémantique.
@27 1 Plan : l'évaluation
Avant de comparer des méthodes, il faut savoir mesurer la qualité d'une traduction.
@28 2 Évaluer une traduction
Critères possibles (Hutchins et Somers, 1992) :
- **adéquation** au texte source et **fluidité** du texte cible ;
- évaluation par la tâche : la traduction permet-elle de faire ce qu'on voulait ?
- coûts et bénéfices.
## Pourquoi une métrique automatique ?
Ces critères sont déjà difficiles à juger pour des humains, et l'évaluation humaine coûte cher. La métrique doit être **rapide**, applicable à **beaucoup de langues** et **corrélée au jugement humain**.
! Adéquation et fluidité sont indépendantes : une phrase très fluide peut dire tout autre chose que la source.
@29 3 Taux d'erreur sur les mots (WER)
Nombre minimal de corrections, en mots, pour passer de la référence à l'hypothèse, divisé par la longueur de la référence. Déjà utilisé en reconnaissance de la parole.
~~~
WER = (S + D + I) / N

S = substitutions   D = suppressions   I = insertions
N = nombre de mots de la RÉFÉRENCE
~~~
## Exemple (complément)
~~~
Réf : le chat dort sur le lit      (N = 6)
Hyp : le chien dort sur lit
1 substitution + 1 suppression  →  WER = 2/6 ≈ 0,33
~~~
Limite en traduction : une seule référence, alors qu'une bonne traduction peut employer d'autres mots ou un autre ordre.
! On divise par la longueur de la référence. Avec beaucoup d'insertions, le WER dépasse 100 %.
@30 3 Levenshtein : l'initialisation
Nombre minimal d'**insertions, suppressions et substitutions** pour transformer une chaîne en une autre. Ici L("chiens", "niche") = 5.
La première ligne et la première colonne valent 0, 1, 2... : partir du vide vers k lettres coûte k opérations.
## La récurrence (complément)
~~~
D[i][j] = min( D[i-1][j-1] + (0 si lettres égales, sinon 1),  diagonale
               D[i-1][j] + 1,                                 haut : suppression
               D[i][j-1] + 1 )                                gauche : insertion
~~~
C'est la même récurrence que l'alignement temporel dynamique (**DTW**) en parole : seuls les coûts changent.
@31 3 Case (N, C)
Les trois flèches rouges montrent les trois voisines utilisées.
- diagonale : 0 + 1 (N ≠ C) = **1**
- haut : 1 + 1 = 2
- gauche : 1 + 1 = 2
On garde le minimum : **1** (substituer N par C).
@32 3 Case (N, H)
- diagonale : 1 + 1 = 2
- haut : 2 + 1 = 3
- gauche : 1 + 1 = 2
Minimum : **2**.
@33 3 Case (N, I)
- diagonale : 2 + 1 = 3
- haut : 3 + 1 = 4
- gauche : 2 + 1 = 3
Minimum : **3**.
@34 3 Case (N, E)
- diagonale : 3 + 1 = 4
- haut : 4 + 1 = 5
- gauche : 3 + 1 = 4
Minimum : **4**.
@35 3 Case (N, N) : les lettres sont égales
- diagonale : 4 + **0** = 4
- haut : 5 + 1 = 6
- gauche : 4 + 1 = 5
Minimum : **4** (en gras sur la diapo). Une identité ne coûte rien.
@36 3 Fin de la première ligne
Case (N, S) : diagonale 5 + 1 = 6, haut 6 + 1 = 7, gauche 4 + 1 = **5**.
La ligne N est complète. On recommence de la même façon pour I, C, H et E.
@37 3 La matrice complète
La distance se lit **en bas à droite : 5**.
Chaque case n'a besoin que de ses voisines du haut, de gauche et en diagonale : on peut remplir ligne par ligne.
Complexité en temps et en mémoire : produit des deux longueurs.
@38 3 Retrouver les opérations (chemin rouge)
On remonte de la dernière case jusqu'au 0 en suivant les cases qui ont donné chaque minimum. Lecture de « niche » vers « chiens » :
| vers le bas, deux fois | supprimer N, I | coût 2
| diagonales | C = C, H = H | coût 0
| vers la droite | insérer I | coût 1
| diagonale | E = E | coût 0
| vers la droite, deux fois | insérer N, S | coût 2
Total : **5**.
@39 3 Plusieurs chemins optimaux (chemin vert)
La distance est unique, mais plusieurs alignements peuvent l'atteindre.
~~~
substituer N → C     1
insérer H            1
I = I                0
substituer C → E     1
substituer H → N     1
substituer E → S     1
               total 5
~~~
! Un seul chemin suffit à l'examen, mais vérifie que la somme de ses coûts vaut la distance.
`);
NOTE('mt', String.raw`
@40 2 BLEU : le principe
**BiLingual Evaluation Understudy** : une « doublure » des évaluateurs humains bilingues.
Hypothèse : plus la traduction automatique ressemble à une traduction humaine professionnelle, meilleure elle est. On compare les **suites de mots communes** avec une ou plusieurs **traductions de référence**.
Il faut une mesure de proximité (inspirée du WER) et un corpus traduit par des professionnels.
Un **n-gramme** est une suite de n mots consécutifs. Contrairement au WER, un score BLEU élevé est bon (complément).
@41 3 BLEU : la définition
BLEU = pénalité de brièveté × moyenne géométrique des précisions sur les 1, 2, 3 et 4-grammes.
~~~
BLEU = BP × (p1 × p2 × p3 × p4)^(1/4)

pn = n-grammes de l'hypothèse retrouvés (avec écrêtage)
     / nombre total de n-grammes de l'hypothèse

BP = 1                       si |hyp| ≥ |ref|
BP = exp(1 − |ref|/|hyp|)    sinon
~~~
## Écrêtage (clipping)
Un n-gramme compte au plus autant de fois qu'il apparaît dans une référence. Hyp « the the the the the the the », réf « The cat is on the mat » : p1 = **2/7**, pas 7/7.
## Pourquoi la pénalité ?
La précision seule favorise les sorties très courtes. |ref| est la longueur de la référence la plus proche.
@42 3 Exemple BLEU : les données
~~~
Hyp   : I am feeling good
Réf 1 : I am happy
Réf 2 : I am feeling very good
~~~
On va calculer p1 à p4. Cadre bleu : n-gramme présent dans **au moins une** référence ; pointillés : absent. Essaie de faire le calcul avant de descendre.
@43 3 Exemple BLEU : p1
Les 4 mots « I », « am », « feeling », « good » sont tous dans les références : **p1 = 4/4**.
@44 3 Exemple BLEU : p2
Trois bigrammes : « I am » (présent), « am feeling » (présent), « feeling good » (absent : la réf. 2 dit « feeling very good »). **p2 = 2/3**.
@45 3 Exemple BLEU : p3
Deux trigrammes : « I am feeling » (présent), « am feeling good » (absent). **p3 = 1/2**.
@46 3 Exemple BLEU : p4
Un seul 4-gramme, « I am feeling good », absent : **p4 = 0/1**.
@47 3 Exemple BLEU : BLEU-4 vaut 0
|hyp| = 4 ; les références font 3 et 5 mots, à égale distance : on prend la plus courte, donc **BP = 1**.
~~~
BLEU-4 = 1 × (1 × 2/3 × 1/2 × 0)^(1/4) = 0
~~~
Un seul pn nul annule toute la moyenne géométrique. Au niveau d'une phrase il faut un **lissage**.
! Un BLEU nul ne veut pas dire que la traduction est mauvaise : ici elle est correcte.
@48 3 Exemple BLEU : BLEU-3
~~~
BLEU-3 = 1 × (1 × 2/3 × 1/2)^(1/3) = (1/3)^(1/3) ≈ 0,69
~~~
Le score dépend fortement de N et du lissage : on ne compare deux BLEU que s'ils sont calculés de la même façon.
@49 3 BLEU : bilan
- Semble corrélé au jugement humain.
- Le score d'une phrase isolée n'a pas vraiment de sens : c'est la quantité qui fait la fiabilité.
- En théorie il faut plusieurs références ; en pratique une seule suffit pour classer des systèmes proches sur un grand corpus.
- Mais une référence unique pénalise les traductions libres, et ajouter des phrases ne corrige pas ce biais.
- Une hausse locale du score ne garantit pas une meilleure traduction.
- Beaucoup de variantes (découpage, lissage) : publier les scores calculés avec **sacreBLEU**.
L'évaluation humaine reste nécessaire.
@50 2 Au-delà de BLEU
| **TER** | distance d'édition avec déplacements de blocs de mots
| **METEOR** | accepte radicaux, lemmes et synonymes
| **BERTScore** | compare les représentations vectorielles (embeddings) des mots
Les deux dernières se rapprochent d'une comparaison du **sens**.
TER est un taux d'erreur (bas = bon) ; METEOR et BERTScore sont des ressemblances (haut = bon) (complément).
@51 2 Évaluation : synthèse
- La métrique automatique est-elle fiable ?
- Valable sur un corpus entier, ou aussi sur une phrase ?
- Dispose-t-on de références, et la comparaison est-elle justifiée ?
- Le **contexte** reste un problème, car on évalue phrase par phrase.
@52 1 Plan : les approches à règles
Aussi appelées approches **expertes** : des linguistes écrivent les dictionnaires et les règles.
@53 3 Triangle de Vauquois : l'approche directe
Le triangle (1968) représente la **profondeur d'analyse** : on monte à gauche en analysant la source, on redescend à droite en générant la cible.
**Approche directe** : tout en bas. On passe de la source à la cible à un seul niveau, presque mot à mot.
@54 3 Triangle de Vauquois : le transfert syntaxique
**Approche par transfert** : on analyse la source jusqu'à un certain niveau, on **transfère** la structure vers la langue cible, puis on génère.
Ici le transfert se fait au niveau **syntaxique** (la structure grammaticale).
@55 3 Triangle de Vauquois : le transfert sémantique
Plus haut dans le triangle, le transfert porte sur le **sens**.
Plus on monte, plus l'analyse et la génération sont coûteuses, mais plus l'étape de transfert est petite.
@56 3 Triangle de Vauquois : l'interlingua
Au sommet, l'**interlingua** : une représentation du sens **indépendante des langues**, qui sert de pivot. Il n'y a plus de transfert.
## Intérêt (complément)
Pour n langues : n analyseurs et n générateurs, au lieu d'un module de transfert par paire de langues. La difficulté est de définir cette représentation universelle.
! À savoir redessiner : les trois approches, avec analyse à gauche et génération à droite.
@57 1 Le triangle en pratique
Version détaillée (Boitet, d'après Vauquois). De bas en haut : texte brut, texte étiqueté (morphosyntaxe), constituants, fonctions syntaxiques, structures sémantiques, interlingua.
Chaque niveau permet un type de transfert. Le principe suffit, le détail n'est pas à apprendre.
@58 1 Exemple : Systran
- Issu du système de l'université de Georgetown ; fondé en 1968, adopté par la Commission européenne en 1976, 38 paires de langues après 2000.
- Beaucoup d'**ingénierie linguistique**, héritée de l'approche directe.
- Un noyau indépendant des langues, des modules d'analyse et de génération, des dictionnaires bilingues.
@59 1 Systran : les dictionnaires
| Radicaux | informations morphologiques, syntaxiques, sémantiques
| Mots simples bilingues | traduction par défaut
| Idiomes | on the one hand = d'un côté
| Sémantique « limitée » | machine translation = traduction automatique
| Homographes | désambiguïsation par le contexte
| « Analytique » | les exceptions
| Sémantique conditionnelle | grow = grandir, élever (animé), cultiver (plante)
@60 2 Systran : les étapes
~~~
1. prétraitement
2. analyse du texte source
3. transfert
4. génération du texte cible
~~~
On retrouve le chemin du triangle de Vauquois.
@61 2 Approches à règles : bilan
- À la Commission européenne (anglais vers français, 1976-1978) : intelligibilité de 47 % à 78 %, taux de correction de 40 % à 36 %.
- Systran perd en général contre les systèmes statistiques (testés sur leur domaine d'entraînement).
- Construire ces systèmes est **coûteux et complexe**.
@62 2 Plan : les approches statistiques
Le cœur du cours : principe, table de traduction, modèle de langue, modèle de distorsion, décodage, réglage.
@63 1 Plan : le principe
On commence par la formule fondatrice : le canal bruité.
@64 3 Le canal bruité : l'idée
On **imagine** que la phrase source s est une phrase cible c qui a été déformée en traversant un canal bruité. Traduire, c'est retrouver le c le plus probable.
~~~
c* = argmax P(c | s)
        c
~~~
**c** = cible, **s** = source, **B** = canal bruité, de la langue cible vers la langue source.
@65 3 Application de Bayes
~~~
P(c|s) = P(c) × P(s|c) / P(s)

c* = argmax P(c) × P(s|c)      (P(s) ne dépend pas de c)
~~~
On sépare deux questions : **P(c)**, la phrase est-elle bien formée ? et **P(s|c)**, correspond-elle à la source ?
! P(s|c) va « à l'envers » (cible vers source) : c'est normal, c'est l'effet de Bayes.
@66 3 Découpage en segments
On ne sait pas estimer P(s|c) pour des phrases entières. On découpe donc s et c en **paires de segments alignés**.
**I** = une segmentation ; on somme sur toutes les segmentations possibles.
~~~
c* = argmax P(c) × Σ_I [ P(I) × Π P(s_i | c_i) ]
~~~
@67 3 L'approximation
Sommer sur toutes les segmentations est trop coûteux : on cherche seulement **la meilleure**.
~~~
c* ≈ argmax P(c) × P(I) × Π P(s_i | c_i)
       c,I
~~~
La somme devient un maximum : c'est pourquoi le signe est ≈.
@68 3 Les quatre composants
| **argmax** | décodeur | cherche la meilleure traduction
| **P(c)** | modèle de langue | fluidité
| **P(I)** | modèle de distorsion | segmentation et ordre
| **Π P(s_i|c_i)** | table de traduction | fidélité
! Question très probable : écrire la formule et donner le rôle de chaque terme.
@69 1 Plan : la table de traduction
Comment estimer P(s_i | c_i) ?
@70 3 La table de traduction
- On l'apprend sur un **corpus parallèle** (bitexte) aligné **phrase par phrase**.
- L'alignement des mots à l'intérieur des phrases n'est pas donné : c'est une **variable cachée**.
- Problème de l'œuf et de la poule : avec le modèle on trouverait les alignements, avec les alignements on calculerait le modèle.
- Solution : l'algorithme **EM** sur les **modèles IBM**.
Résultat, une liste « source ||| cible ||| probabilité », par exemple gens ||| people ||| 0,781.
@71 3 L'algorithme EM
Algorithme itératif qui maximise la **vraisemblance** d'un modèle ayant des variables non observées.
~~~
1. initialiser les paramètres (ex. : tous les alignements équiprobables)
2. E : avec les paramètres actuels, probabilité de chaque lien
3. M : réestimer les paramètres en comptant chaque lien
       pondéré par sa probabilité
4. recommencer en 2 tant que la vraisemblance augmente
~~~
Aussi utilisé pour les HMM (**Baum-Welch**) et les mélanges de gaussiennes.
! EM garantit que la vraisemblance ne baisse pas, mais en général pas d'atteindre le meilleur optimum (complément).
@72 3 Exemple EM : initialisation
Trois paires : (la maison / the house), (la maison bleue / the blue house), (la fleur / the flower).
Au départ, aucune préférence : t = **0,25** partout, car il y a 4 mots anglais possibles (the, house, blue, flower).
L'épaisseur d'un trait représente la probabilité du lien.
@73 3 Exemple EM : itération 1
## Le calcul (complément)
Chaque mot anglais se partage également entre les mots français de sa phrase : 1/2, 1/3, 1/2.
~~~
count(the, la) = 1/2 + 1/3 + 1/2 = 4/3
total des liens de « la » = 3
t(the|la) = (4/3) / 3 = 4/9 ≈ 0,44

t(house|maison) = (1/2 + 1/3) / 2 = 5/12 ≈ 0,42
t(blue|bleue)   = 1/3 ≈ 0,33
t(flower|fleur) = 1/2 = 0,50
~~~
« la » et « the » apparaissent ensemble dans les trois paires : leur probabilité monte le plus.
@74 3 Exemple EM : itération 2
t(the|la) = 0,55 ; t(flower|fleur) = 0,59.
Puisque « the » s'explique de mieux en mieux par « la », il reste « flower » pour « fleur » : **principe des tiroirs**.
@75 3 Exemple EM : itération 5
t(blue|bleue) = 0,75 ; t(house|maison) = 0,66.
« blue » se fixe sur « bleue », ce qui laisse « house » à « maison ».
@76 3 Exemple EM : convergence
Itération 10 : 0,94 ; 0,84 ; 0,89 ; 0,90.
La bonne structure **émerge sans aucun lien annoté à la main**.
@77 2 Exemple EM : lire la table
Les probabilités finales **sont** la table de traduction lexicale : t(house|maison) = 0,84, etc.
Sur un corpus réel : des millions de paires de phrases et quelques itérations de chaque modèle IBM.
@78 3 Des mots aux segments
La grille montre un alignement espagnol-anglais : une case noire est un lien entre deux mots.
- IBM aligne dans un seul sens : on l'exécute **dans les deux sens** puis on combine (**symétrisation**, p.152).
- On extrait toutes les paires de segments **cohérentes** : aucun lien ne sort de la paire (p.154).
- On les note par fréquence relative : P(s|c) = C(s,c) / C(c).
- Les segments capturent les réordonnancements locaux et les expressions (chat sauvage = wild cat).
@79 1 Plan : le modèle de langue
Le terme P(c) de la formule.
@80 3 Le modèle de langue n-gramme
Il mesure si une phrase de la langue cible est bien formée. Il s'apprend sur du texte **monolingue**, bien plus abondant que les bitextes.
Hypothèse de **Markov** : un mot ne dépend que des n−1 précédents.
~~~
P(m1 ... mk) ≈ Π P(mj | les n−1 mots précédents)

bigramme : P(dort | chat) = C(chat dort) / C(chat)
~~~
Il faut deux compléments pour les données manquantes : **lissage** et **repli** (back-off).
@81 2 Un vrai modèle de langue
Format SRILM (ARPA), le même que dans le TP Viterbi. Trois colonnes :
~~~
log10(probabilité)   n-gramme   log10(poids de repli)
~~~
Les logarithmes évitent les produits de très petits nombres : on **additionne** les scores. Plus le nombre est proche de 0, plus c'est probable (complément).
@82 2 Le lissage
## Les problèmes
- Les mots inconnus.
- La **loi de Zipf** : énormément d'événements rares.
## La solution
Retirer un peu de probabilité aux événements vus pour la réserver aux non vus (Laplace, **Good-Turing**...).
~~~
r* = (r + 1) × n(r+1) / n(r)
n(r) = nombre de n-grammes vus exactement r fois
~~~
Sans lissage, un seul n-gramme jamais vu donne une probabilité nulle à toute la phrase.
@83 2 Le modèle de repli (Katz, 1987)
- Si on a assez d'observations, on utilise la fréquence relative, **diminuée** par un facteur d.
- Sinon on **se replie** sur le (n−1)-gramme, multiplié par un poids α.
- β est la masse de probabilité retirée par d ; α la redistribue pour que la somme reste 1.
La condition imprimée sur la diapo porte sur l'historique ; la formulation habituelle de Katz teste le compte du n-gramme complet, comme dans la formule de β.
@84 1 Plan : le modèle de distorsion
Le terme P(I) : comment gérer l'ordre des mots.
@85 3 Le réordonnancement
- **Dans** un segment : l'ordre est appris avec lui (chat sauvage = wild cat).
- **Entre** segments : modèle de distorsion. Le décodeur peut remettre un segment à plus tard, avec une **distance de saut limitée**.
- Score : fixe selon la distance, ou appris sur les alignements.
! Avec réordonnancement totalement libre, le décodage est **NP-complet** : d'où la limite de saut.
@86 1 Plan : le décodage
Comment trouver l'argmax sans essayer toutes les phrases.
@87 3 Le décodeur
- Algorithme de **Viterbi** : programmation dynamique, comme Levenshtein.
- Polynomial en la longueur de la phrase (sans réordonnancement).
- La fonction de score doit être **incrémentale** et à **historique limité**.
- **Beam search** pour réduire le nombre d'hypothèses.
- Outil : **Moses**. C'est le deuxième TP.
@88 3 Exemple de décodage : les données
On traduit « The wild cat eats » vers le français, avec la table affichée.
Modèle de langue trigramme (historique de 2 mots), segments de 2 mots au maximum, sans réordonnancement.
La table se lit « français ||| anglais ||| P(anglais | français) ».
@89 3 Décodage : les piles
Une **pile par nombre de mots sources déjà traduits**. La pile 3 contient toutes les traductions partielles de « The wild cat ».
@90 3 Décodage : empiler la première hypothèse
Pour « The », la seule entrée est « Le » : on l'ajoute à la pile 1.
@91 3 Décodage : évaluer
Le score combine la table de traduction et le modèle de langue : P(« Le » en début de phrase) × P(The | Le).
Le vert indique que l'hypothèse est évaluée.
@92 3 Décodage : le mot 2
On prolonge la pile 1 avec « wild » = sauvage : « Le sauvage ». Chaque état garde les **deux derniers mots**, nécessaires au trigramme.
@93 3 Décodage : évaluer le mot 2
Nouveau score = score de « Le » × P(sauvage | début, Le) × 0,74.
Même un français bizarre (« Le sauvage ») est gardé : la suite peut encore le rendre bon ou non.
@94 3 Décodage : deux façons d'arriver à la pile 3
- Depuis la pile 2, avec 1 mot : « Le sauvage » + **chat** (cat).
- Depuis la pile 1, avec un segment de 2 mots : « Le » + **chat sauvage** (wild cat).
Le segment permet d'obtenir le bon ordre des mots.
@95 3 Décodage : libérer la pile 1
Le plus long segment source fait 2 mots : pour la suite, on ne repart plus de la pile 1. Seul l'historique utile à la **table de traduction** est conservé.
@96 3 Décodage : réduire les états
Le trigramme ne regarde que les 2 derniers mots : « Le » (grisé) n'influencera plus le futur. C'est ce qui permettra de fusionner des états.
`);
NOTE('mt', String.raw`
@97 3 Décodage : évaluer la pile 3
Les deux hypothèses ont un score. « Le chat sauvage » (vert foncé) est meilleur que « Le sauvage chat » : le modèle de langue préfère le bon ordre français.
@98 3 Décodage : remplir la pile 4
Pour « eats » : « mange » ou « dévore » ajoutés à chacune des deux hypothèses de la pile 3 (4 possibilités), plus le segment « chat mange » (cat eats) ajouté à la pile 2. Soit **5 hypothèses**.
@99 3 Décodage : libérer la pile 2
La pile 4 est complète, la pile 2 ne sert plus : les segments n'ont pas plus de 2 mots.
@100 3 Décodage : ne garder que l'historique utile
Seuls les deux derniers mots de chaque hypothèse (en noir) comptent encore pour le trigramme.
@101 3 Décodage : évaluer la pile 4
Chaque hypothèse reçoit un score : vert = bon, rouge = mauvais. On remarque que plusieurs ont maintenant les **mêmes deux derniers mots**.
@102 3 Décodage : fusion des états identiques (1)
Deux hypothèses terminées par « chat mange » forment le **même état** : leur avenir sera identique. On ne garde que la **meilleure**.
@103 3 Décodage : fusion des états identiques (2)
La fusion continue jusqu'à ce que chaque historique n'apparaisse qu'une fois.
C'est le principe de la **programmation dynamique** : on peut jeter l'autre chemin sans risque, le résultat reste exact.
@104 3 Complexité de Viterbi
~~~
O( H_TT × V^(H_LM + 1) × L )

L    = longueur de la phrase
V    = taille du vocabulaire
H_TT = longueur du plus long segment
H_LM = historique du modèle de langue
~~~
**Linéaire en L**, mais exponentiel en l'historique du modèle de langue.
@105 3 Beam search
On limite chaque pile à **B_max** hypothèses : les moins bonnes sont supprimées.
~~~
O( H_TT × B_max × L )
~~~
! Le beam search est une heuristique : la meilleure solution peut avoir été éliminée trop tôt.
@106 1 Plan : le réglage
Comment pondérer les différents modèles.
@107 3 Modèle log-linéaire : le point de départ
~~~
c* ≈ argmax P(c) × P(I) × Π P(s_i | c_i)
~~~
Les modèles sont estimés séparément et imparfaitement : leur accorder le même poids n'est pas optimal.
@108 3 Ajouter des poids
Chaque modèle est élevé à une puissance **α** :
~~~
c* = argmax P(c)^α1 × P(I)^α2 × Π P(s_i|c_i)^α3
~~~
Un α grand donne plus d'importance au modèle.
@109 3 Passer au logarithme
Le log transforme les produits en sommes et les puissances en coefficients, sans changer l'argmax.
~~~
c* = argmax α1 log P(c) + α2 log P(I) + α3 Σ log P(s_i|c_i)
~~~
@110 3 La forme générale
~~~
c* = argmax Σ_m α_m × log m(s, c, I, ...)
~~~
Une simple **somme pondérée** de M modèles.
@111 3 Les conséquences
- Ce n'est plus une probabilité : chaque modèle devient une **caractéristique** avec un poids libre, et on peut en ajouter (longueur, pénalités...).
- Le canal bruité « pur » est abandonné au profit de la performance.
@112 2 Réglage des poids
Les α sont réglés sur un **corpus de développement** pour **maximiser BLEU** : la métrique d'évaluation devient l'objectif.
BLEU est constant par morceaux : **pas de gradient**. On utilise :
| **MERT** | recherche linéaire exacte, une direction à la fois
| **PRO** | apprendre à classer les traductions comme BLEU
| **MIRA** | apprentissage en ligne à marge
@113 3 Approches statistiques : bilan
## Forces
- Pas de règles : une nouvelle paire de langues ne demande qu'un corpus parallèle.
- Meilleurs résultats jusqu'à environ 2016 : « rien ne vaut plus de données ».
## Faiblesses
- Dépend de la disponibilité et du domaine des corpus.
- Aucune connaissance linguistique : retour en bas du triangle de Vauquois.
- Mauvaise gestion des **dépendances longues** (n-grammes, segments courts).
@114 2 Plan : les approches neuronales
Rappels sur les réseaux, TA neuronale supervisée, puis faiblement supervisée.
@115 1 Plan : rappels sur les réseaux de neurones
Représentations de mots, vocabulaire, réseaux récurrents.
@116 2 Représenter les mots
« On connaît un mot à ses fréquentations » (Firth) : des mots qui apparaissent dans les mêmes contextes ont des sens proches.
- Approche par fréquences : **LSA**.
- **Embeddings** : vecteurs denses appris (Word2Vec, GloVe).
Les directions ont un sens : roi − homme + femme ≈ reine ; même chose pour les temps des verbes.
@117 3 Le problème du vocabulaire et BPE
Avec des mots entiers, le vocabulaire est énorme et il y a des inconnus ; avec des caractères, les séquences deviennent trop longues. **BPE** (byte-pair encoding) choisit un niveau intermédiaire.
~~~
1. découper les mots en caractères
2. tant que le vocabulaire n'a pas la taille voulue (~10 à 30 k) :
     trouver la paire adjacente la plus fréquente
     l'ajouter au vocabulaire
     remplacer toutes ses occurrences
~~~
Plus de mot inconnu : au pire, un mot est épelé.
Exemple (complément) : sur « bas basse bas », on peut fusionner b+a, puis ba+s.
@118 2 Réseaux récurrents
- Le **même réseau** à chaque pas, avec une mémoire : l'état caché h_t résume x1 à xt.
- Plus de fenêtre fixe comme avec les n-grammes.
- Problème : le **gradient s'évanouit** sur les longues distances.
- Solution : **LSTM**, dont des « portes » décident ce que la mémoire conserve.
@119 1 Plan : TA neuronale supervisée
Entraînée sur des bitextes.
@120 1 L'approche « classique » et sa limite
Des LSTM empilés produisent **un mot de sortie par mot d'entrée**, comme un étiqueteur.
Mais une traduction n'a ni la même longueur ni le même ordre que la source.
@121 3 Le modèle encodeur-décodeur
- L'**encodeur** lit la phrase source et la résume en un vecteur e.
- Le **décodeur** génère la cible mot à mot ; chaque mot produit est réinjecté (**auto-régressif**).
- Il modélise **P(c|s) directement** : plus de Bayes, plus de modèle de langue séparé, plus de table de segments.
- Entraînement de bout en bout.
! Limite : un seul vecteur pour toute la phrase est un **goulot d'étranglement** ; les phrases longues sont mal traduites.
@122 3 L'attention
On garde **tous** les états de l'encodeur h1 à hT. À chaque mot produit, le décodeur (état s) choisit où regarder :
~~~
score    : a_i = s · h_i          (produit scalaire)
poids    : α = softmax(a)         (positifs, somme 1)
contexte : c = Σ α_i × h_i
~~~
Le résumé de la source est recalculé à chaque pas. Les poids ne sont jamais annotés : ils sont appris.
La petite matrice montre que « black » regarde « noir » : l'attention suit le sens, pas l'ordre.
@123 2 L'attention est un alignement souple
Chaque case montre le poids d'un mot anglais sur un mot français ; la diagonale correspond à l'ordre commun, les écarts aux inversions.
C'est la **variable cachée des modèles IBM**, ici douce et apprise avec la traduction. C'est aussi la fenêtre de Weaver, étendue à toute la phrase.
@124 3 Le Transformer
- **Plus de récurrence**.
- **Auto-attention multi-têtes** : chaque mot regarde les autres mots de la même phrase.
- **Encodage positionnel**, car sans récurrence l'ordre serait perdu.
En bas : « it » regarde « animal » ou « street » selon que la phrase finit par « tired » ou « wide ».
@125 3 Beam search neuronal
~~~
P(c|s) = Π_t P(c_t | c_1 ... c_t−1, s)
~~~
- **Glouton** : le meilleur mot à chaque pas ; une erreur précoce est irrattrapable.
- **Beam search** : garder les B meilleures traductions partielles.
! Différence avec le décodeur statistique : l'état dépend de **tout** l'historique, donc **pas de fusion** et pas de programmation dynamique.
@126 3 Approches neuronales : bilan
- P(c|s) direct : le terme « modèle de langue » disparaît.
- Attention : alignement souple appris.
- Beam search : Viterbi sans l'hypothèse de Markov.
- BPE : plus de mots inconnus.
- Meilleure grammaire et fluidité.
- Lent à entraîner, rapide à générer, besoin de **grands bitextes**.
@127 1 Plan : moins de supervision
Que faire quand les bitextes manquent ?
@128 2 Vers moins de supervision
- **Rétro-traduction** : traduire du texte monolingue cible vers la source pour fabriquer des paires d'entraînement.
- **Un modèle multilingue** : il traduit des paires jamais vues ensemble (**zero-shot**).
- **TA non supervisée** à partir de corpus monolingues.
- **LLM** : la traduction est un effet secondaire de la prédiction du mot suivant.
- Les **langues peu dotées** restent le cas difficile.
@129 1 Plan : conclusion
Les cycles de l'histoire de la traduction automatique.
@130 3 Cycles du triangle : les règles
1950-1980 : traduction directe puis **transfert** (en rouge) ; l'interlingua reste hors de portée.
@131 3 Cycles du triangle : les statistiques
1990-2015 : retour à la **traduction directe**, apprise à partir de données.
@132 3 Cycles du triangle : le neuronal
Depuis 2015 : toutes les langues dans un même espace vectoriel, une **interlingua qu'aucun humain ne peut lire**.
@133 3 Cycles du triangle : les LLM
Entraînés surtout sur l'anglais, ils semblent « penser en anglais » : de nouveau une **langue pivot**.
Message : chaque modèle abandonné revient sous une autre forme.
@134 3 Cycles du modèle de langue : statistique
~~~
SMT (1990) : c* = argmax P(c) × P(s|c)
~~~
Bayes fait apparaître un modèle de langue, appris sur des données monolingues.
@135 3 Cycles du modèle de langue : neuronal
~~~
NMT (2014) : c* = argmax P(c|s)
~~~
Un seul réseau : le modèle de langue disparaît.
@136 3 Cycles du modèle de langue : LLM
~~~
LLM (2020) : c* = argmax P(c | "Translate into French: " s)
~~~
Le modèle de langue **est** le traducteur : le terme introduit par Bayes finit par tout faire.
! Les trois formules sont un excellent sujet de question de synthèse.
@137 2 Le mémorandum de Weaver, à nouveau
| Universaux | espace vectoriel partagé de la TA neuronale
| Cryptographie | canal bruité, dont le modèle de langue fait désormais tout
| Contexte | n-grammes puis attention
| Logique | TA neuronale et LLM
@138 2 Conclusion : apports et défauts des LLM
La TA transforme une séquence en une autre (**seq2seq**).
- Apports : au-delà de la phrase ; plus besoin de bitextes ; tolèrent en partie les documents mal formés.
- Défauts : **hallucinations** et traductions trop littérales.
@139 1 Conclusion : difficultés et perspectives
- Mise en place coûteuse (chaque paire de langues), maintenance difficile, problème de l'évaluation.
- Vers des ressources toujours plus grandes, des modèles de langue multilingues, des données et un contexte multimédia.
@140 1 Références (1/10)
Bibliographie, rien à apprendre. Ici : TA neuronale non supervisée, **attention** (Bahdanau 2015), **modèles IBM** (Brown 1990, 1993), modèle de langue neuronal (Bengio 2003).
@141 1 Références (2/10)
LLM (Brown 2020), architectures linguistiques (Boitet), MIRA (Chiang), encodeur-décodeur (Cho 2014), BERT (Devlin).
@142 1 Références (3/10)
Biais des références pour BLEU (Freitag), Firth, algorithme de compression à l'origine de BPE (Gage), PRO, histoire de la TA (Hutchins), LSTM.
@143 1 Références (4/10)
TA multilingue (Johnson), modèle de repli (**Katz**), **Moses**, complexité du décodage (Knight), le livre de **Koehn** « Statistical Machine Translation », bon complément pour réviser.
@144 1 Références (5/10)
Segments (Koehn, Och, Marcu), TA non supervisée, LSA, article sur l'attention (Lemberger), **Levenshtein** (1966), Luong.
@145 1 Références (6/10)
Introduction à la TA (Max), **Word2Vec**, modèle de langue récurrent, approche par corpus (Nagao), NLLB (200 langues), **MERT** (Och).
@146 1 Références (7/10)
Modèle log-linéaire, comparaison des alignements, sacreBLEU (Post), article **BLEU** (Papineni 2002), GloVe.
@147 1 Références (8/10)
Expressions multi-mots (Sag), **TER** (Snover), rétro-traduction et **BPE** (Sennrich).
@148 1 Références (9/10)
Seq2seq (Sutskever), Transformer, **Vauquois**, **Viterbi** (1967), « Attention Is All You Need ».
@149 1 Références (10/10)
Le mémorandum de **Weaver** et l'étude sur la « langue latente » des LLM (Wendler 2024).
@150 1 Bonus : la TA statistique en détail
Non présenté en cours : modèles IBM, symétrisation, extraction de segments. Ces diapos détaillent la p.78.
@151 1 Les modèles IBM
La phrase cible génère la phrase source ; chaque mot source est lié à un seul mot cible (ou à NULL, le mot vide).
| Modèle 1 | traduction lexicale seule ; EM atteint l'optimum global
| Modèle 2 | ajoute les positions des mots
| Modèle 3 | ajoute la **fertilité** (combien de mots un mot génère) et NULL
| Modèle 4 | réordonnancement relatif
| Modèle 5 | corrige la masse perdue sur des alignements impossibles
En pratique, quelques itérations de chaque modèle, chacun initialisant le suivant (Giza++).
@152 1 Symétrisation
IBM n'autorise qu'un mot cible par mot source. On aligne dans les deux sens puis on combine :
- **intersection** : liens fiables mais peu nombreux ;
- **union** : plus de liens mais bruités ;
- compromis : partir de l'intersection et l'étendre.
@153 1 Étendre l'intersection
En noir, l'intersection ; en gris, des liens de l'union. Les flèches montrent qu'on ajoute les liens **voisins** de ceux déjà retenus.
@154 1 Extraction de segments : les plus courts
Une paire est **cohérente** si aucun mot intérieur n'est lié à un mot extérieur. En bleu, les plus petites : (Maria, Mary), (no, did not), (slap, daba una bofetada)...
@155 1 Extraction : combinaisons de deux
En vert, des blocs voisins réunis, par exemple (Maria no, Mary did not).
@156 1 Extraction : segments plus longs
En rouge, des assemblages de trois blocs, par exemple (a la bruja verde, the green witch).
@157 1 Extraction : encore plus longs
En magenta, des segments couvrant presque toute la phrase. Les segments longs sont plus précis mais réapparaissent rarement.
@158 1 Extraction : la phrase entière
En dernier, la paire de phrases complète. Toutes ces paires alimentent la table de traduction, notée par fréquence relative.
`);
