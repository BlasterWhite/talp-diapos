NOTE('intro', String.raw`
@1 1 Traitement automatique des langues et de la parole
Cours d'introduction de **Pauline Mas** (doctorante à l'IRISA, Voxygen), d'après les diapos de D. Lolive. Il pose le vocabulaire utilisé dans tout le module.
@2 1 Sommaire
Présentation du cours, introduction, qu'est-ce que la parole, qu'est-ce que le texte, tâches et évaluation, références.
@3 1 Sommaire : présentation du cours
Objectifs et organisation du module.
@4 1 Objectifs du module
- Connaître les technologies des **systèmes d'interaction** : automatisation, concepts autour du texte et de la parole, buts et défis.
- Illustrer l'évolution de l'apprentissage automatique sur un domaine précis : systèmes experts, modélisation statistique, apprentissage profond.
@5 1 Organisation
| Introduction | 4 h
| Traduction automatique | 4 h
| Systèmes de dialogue | 8 h
| TAL (texte) | 4 h
| Synthèse vocale | 4 h
| Examen | 2 h
! Les supports « systèmes de dialogue » et « TAL texte » ne sont pas dans ton dossier, donc pas sur ce site. Vérifie sur Moodle.
@6 1 Sommaire : introduction
Communication, interaction homme-machine et applications.
@7 2 La communication et la chaîne de la parole
La communication est le processus par lequel quelqu'un **encode** un message et le transmet à un destinataire. Le **canal**, le **bruit** et les étapes d'**encodage et décodage** peuvent introduire des erreurs.
Sur le schéma : cerveau du locuteur, nerfs moteurs, articulateurs, onde sonore, oreille de l'auditeur, nerfs sensoriels, cerveau. Le locuteur s'entend aussi lui-même (**boucle de retour**).
@8 1 Le rôle central du langage
- **Langage** : système normalisé qui garantit la cohérence et l'intelligibilité des messages.
- Supports courants : oral, gestuel, écrit.
- Les symboles sont **arbitraires** : rien dans le mot « chat » ne ressemble à un chat.
- Communication **non verbale** : gestes, posture, expressions, regard.
@9 1 L'interaction homme-machine
Elle est le plus souvent **textuelle**, avec peu de retour : un programme reçoit une requête et produit une réponse. Il manque le naturel d'une conversation.
@10 3 La chaîne d'un système vocal
~~~
1. ASR : reconnaissance de la parole (son → texte)
2. NLU : compréhension du langage
3. système de dialogue
4. traduction automatique (si besoin)
5. synthèse vocale (texte → son)
~~~
Défis : **expressivité et émotion**, traitement adapté au **contexte**, **robustesse** (documents et interactions complexes).
! Savoir donner les cinq briques dans l'ordre et développer les sigles ASR et NLU.
@11 1 Ce que cela demande
- Entrées et sorties en parole et/ou texte.
- Trois domaines : **linguistique**, **traitement du signal**, **informatique**.
- Recours massif à l'**apprentissage automatique**.
@12 1 Applications : panorama
Interaction simple et robotique, accessibilité (aide à la lecture et à la communication, détection de problèmes de santé), web (recherche, recommandation, détection de deepfakes), loisirs (doublage, jeux), éducation.
@13 1 Applications : exemples connus
Assistants personnels (Siri, Cortana), domotique (Google Home, Echo), agents conversationnels (ChatGPT, Copilot, Gemini). De nombreuses entreprises sont actives, dont Orange, Airbus et Voxygen.
@14 2 Introduction : à retenir
- L'interaction humaine utilise un système codé d'unités arbitraires : le **langage**.
- Le traitement du langage et de la parole permet aux machines d'échanger avec les utilisateurs.
- Toute interaction utilisateur-machine implique une forme de traitement du langage.
@15 1 Sommaire : qu'est-ce que la parole ?
Quatre parties : communication, production et perception, structure, traitement.
@16 1 La parole et la communication
Première partie.
@17 1 La parole, mode de communication par défaut
- Débit de transmission d'information élevé.
- Robustesse renforcée par l'évolution : **articulateurs** (langue, larynx), cerveau et capacités cognitives, **contrôle moteur** de la parole.
@18 1 Production et perception
Deuxième partie : comment on produit et comment on entend la parole.
@19 3 Le modèle source/filtre
| Poumons | source d'**énergie** (flux d'air)
| Larynx | principale **source** sonore (cordes vocales)
| Tête (conduit vocal) | **filtre** les vibrations
La source produit un son brut ; la forme de la bouche et du nez le transforme en un son reconnaissable. Ce modèle est la base de nombreux synthétiseurs.
@20 2 Ce qui distingue les sons
- La **forme de la bouche** (résonance).
- La **position des articulateurs** (obstruction du passage de l'air).
- L'**ouverture** de la bouche.
@21 1 La vibration des cordes vocales
Animation de l'université Lyon 1 (lien « Watch » dans le PDF). Les cordes s'écartent sous la pression de l'air puis se referment, aidées par la force de Bernoulli : ce cycle répété crée la vibration.
@22 3 Voisement et fréquence fondamentale
- Son **voisé** : vibration quasi périodique des cordes vocales (a, z, v).
- Son **non voisé** : cordes ouvertes (s, f).
- **F0** : fréquence de vibration des cordes vocales.
! La diapo associe une F0 haute à des cordes « plus fines et plus longues ». La description habituelle est différente : des cordes longues et épaisses donnent une F0 **basse** (voix d'homme), et c'est en les **tendant** qu'on les affine et qu'on fait monter F0. Fais préciser en cours la formulation attendue à l'examen.
@23 2 La perception de la parole
Le graphique montre le **champ auditif** : niveau en dB selon la fréquence.
- Du **seuil d'audition** (dans le silence) au seuil d'inconfort.
- Référence : 0 dB SPL = 20 µPa à 1 kHz.
- La sonie perçue **double tous les 10 dB**.
- **Courbes isophoniques** : tous les points d'une courbe sont perçus aussi forts.
- Sensibilité maximale autour de 1 kHz selon la diapo, là où se trouve l'essentiel de l'information de parole.
@24 1 La structure de la parole
Troisième partie : des sons jusqu'au sens.
@25 3 Phonétique et phonologie
| | Phonétique | Phonologie
| Étudie | tous les sons que l'appareil vocal peut produire | la **fonction** des sons dans une langue
| Méthode | description acoustique « objective » | **paires minimales** (pain / bain)
| Langue | indépendante | dépendante
| Unité | **phone** | **phonème**
Un **allophone** est une variante de prononciation d'un même phonème, qui ne change pas le sens (le « r » roulé ou grasseyé en français).
! Question classique : différence entre phone, phonème et allophone.
@26 2 L'alphabet phonétique international : les consonnes
L'API note tous les sons connus des langues humaines (consonnes, voyelles, semi-voyelles).
- Consonnes **pulmonaires**, décrites par le **lieu** (labial, dental, coronal) et le **mode** d'articulation (nasal, fricatif).
- Consonnes **non pulmonaires** : clics, éjectives.
- Consonnes **co-articulées** : deux lieux d'articulation.
@27 2 L'API : les voyelles
Le trapèze représente la position de la langue.
- Axe vertical : **hauteur** de la langue (voyelle fermée ou ouverte).
- Axe horizontal : **avant** (près des dents) ou **arrière** (près de la glotte).
- **Arrondissement** des lèvres (i non arrondi, u arrondi).
- **Diphtongue** : voyelle qui glisse d'un timbre à un autre.
@28 2 La syllabe
~~~
syllabe = attaque + rime (noyau + coda)
cat  : k | a | t
skin : sk | i | n
~~~
- Le **noyau** est la voyelle ; attaque et coda sont des consonnes ou des semi-voyelles.
- Elle peut chevaucher deux mots (**liaison**).
- Elle porte le **ton** dans les langues à tons (chinois).
@29 2 La morphologie
Étude de la forme des mots. Un **morphème** est la plus petite unité porteuse de sens.
| **Flexion** | chat → chats (nombre, temps)
| **Dérivation** | chat → chaton (nouveau mot)
| **Composition** | porte + clés → porte-clés
L'arbre découpe un long composé allemand (championnat du monde de moto).
@30 2 La syntaxe
Ensemble des contraintes sur la structure des phrases (mots, groupes, propositions, phrases).
- **Étiquettes morphosyntaxiques** (POS) : catégorie de chaque mot **en contexte** (nom, verbe, auxiliaire).
- **Arbres syntaxiques** : fonctions des mots et dépendances entre constituants.
Dans l'arbre : S phrase, NP groupe nominal, VP groupe verbal, CP proposition subordonnée.
@31 3 Sémantique et pragmatique
- **Sémantique** : étude du sens. Une phrase peut être grammaticale et absurde : « Colorless green ideas sleep furiously ».
- **Pragmatique** : influence du **contexte** sur le sens. « Tu veux un café ? » est une offre, pas de la curiosité.
La pragmatique analyse une fenêtre plus large : énoncé, connaissances préalables, intention.
@32 3 La prosodie
Phénomènes de la parole qui ne relèvent pas de la grammaire ni du sens des mots.
- Composantes : **F0**, **durée** des segments, **pauses**, qualité de voix, disfluences.
- Perçue comme **mélodie, intensité, rythme**.
- Renseigne sur la structure de la phrase, l'**emphase**, l'**émotion**.
La figure montre la courbe de F0 au-dessus du signal découpé en phones.
@33 3 Les couches de la parole
| Pragmatique | « Il fait froid ici » = ferme la fenêtre
| Sémantique | « captivante » ou « une déception »
| Syntaxique | « Je le veux » ou « C'est ce que je veux »
| Lexicale | « travailleur » ou « zélé »
| Syllabique | « What? » ou « Wh-wh-what? »
| Phonémique | « Give it to me » ou « Gimme »
| Prosodique | « But of course. » ou « But of course! »
Chaque couche permet d'**exprimer** quelque chose de différent.
@34 2 La parole : à retenir
- Mode de communication robuste, façonné par l'évolution.
- Production : système de pression d'air et système vibratoire, puis filtrage par le conduit vocal.
- Perception sur une échelle logarithmique.
- Plusieurs couches linguistiques entre le son et le sens, décrites avec l'API.
! La diapo écrit « pression d'air (source) et système vibratoire (filtre) » ; dans le modèle de la p.19, le filtre est le conduit vocal (la tête).
@35 1 Le traitement de la parole
Quatrième partie : la parole vue comme un signal.
@36 3 La parole est un signal structuré
~~~
micro (analogique) → échantillonnage → transformée de Fourier discrète
~~~
- Théorème de **Nyquist** (complément) : la fréquence d'échantillonnage doit valoir au moins deux fois la fréquence maximale à conserver.
| Grandeur physique | Perception
| **F0** (fréquence fondamentale) | **pitch** (hauteur)
| **puissance** | **loudness** (sonie)
Les **formants** F1 à F3 sont les résonances du conduit vocal ; ils caractérisent les voyelles.
@37 2 Lire une analyse de parole
De haut en bas :
- la **forme d'onde** (amplitude au cours du temps) ;
- la courbe de **F0**, absente sur les sons non voisés ;
- le **spectrogramme** (fréquence selon le temps, noir = forte énergie) ;
- la transcription phonétique alignée.
@38 2 Deux spectres comparés
Énergie selon la fréquence, pour un instant donné.
- Le **z** de « was » : énergie importante dans les hautes fréquences (bruit de friction).
- La voyelle de « but » : énergie concentrée dans les basses fréquences, avec des pics (formants).
@39 3 Les défis du traitement de la parole
- **Prononciation** : passer des lettres aux phonèmes (lexique ou modèle) ; variabilité (accents, expressivité) ; noms propres, prononciation selon le contexte.
- **Disfluences** : répétitions, faux départs, « euh », hésitations.
- **Prosodie** : problème **un-vers-plusieurs** (plusieurs réalisations valides d'un même message) ; style, émotion, contrôle de l'expressivité.
@40 2 Traitement de la parole : à retenir
- Numériser fait **perdre de l'information**.
- Descripteurs : analyse fréquentielle, spectre de puissance, sonie.
- La parole spontanée est difficile à modéliser : on ne peut pas simplement jeter les disfluences.
@41 1 Sommaire : qu'est-ce que le texte ?
Un support dérivé de la parole, au-delà des mots, cotexte et contexte, retour à la parole.
@42 1 Un support de communication dérivé de la parole
Première partie.
@43 1 Définitions linguistiques du texte
Trois citations qui insistent sur : la **cohérence** et la complétude, un **événement de communication en contexte**, une **unité de sens** qui n'est pas définie par sa taille.
@44 1 L'orthographe
- Convention partagée par une communauté pour représenter une langue orale.
- Repose sur la même structure linguistique que la parole.
- Conserve l'information plus longtemps que la parole.
@45 2 Les graphèmes
Un **graphème** est la plus petite unité écrite. Selon la langue, il représente :
| consonnes | hébreu, arabe
| phonèmes | latin, grec, cyrillique
| syllabes | langues indiennes
| mots | chinois
La correspondance **un graphème = un son** est l'exception. La figure écrit la même phrase dans plusieurs systèmes.
@46 1 Étude de cas : l'écrit français (1)
- Alphabet latin.
- Au Moyen Âge, orthographe variable selon le dialecte et le scribe : on écrit comme on parle.
- La copie à la main diffuse les erreurs comme des formes valides.
- Premières conventions vers la Renaissance.
@47 1 Étude de cas : l'écrit français (2)
- Orthographe moderne fixée au XVIIIe siècle, avec l'Académie française, qui voulait distinguer les lettrés des « ignorants ».
- L'**étymologie** l'emporte sur la phonétique : le français devient plus dur à écrire.
- L'école démocratise les conventions ; des réformes se succèdent.
@48 1 Ce que cela dit des conventions écrites
- L'écrit ne se déduit pas entièrement de l'oral.
- Il change avec le temps.
- Il est **socialement et politiquement chargé** (exemple : la réforme d'orthographe appliquée en 2016).
`);
NOTE('intro', String.raw`
@49 1 Étude de cas : l'écrit anglais
- Alphabet latin, en perdant des lettres du vieil anglais.
- Orthographe variable au Moyen Âge, comme en français.
- **1476** : l'imprimerie de Caxton **fige l'orthographe** en plein « Great Vowel Shift » (grand changement des voyelles) : l'écrit et la prononciation divergent durablement.
- Des habitudes étrangères s'ajoutent (le h de « ghost » vient de typographes flamands).
@50 1 Relatinisation et fausses étymologies
- Au XVIe siècle, des savants ajoutent des lettres « latines » : le b de « debt » (debitum).
- « island » reçoit un s muet par confusion avec « isle ».
- Webster réforme l'orthographe américaine (colour → color) comme acte d'**identité nationale**.
@51 1 L'anglais confirme les mêmes conclusions
- Pas entièrement phonémique, évolue, mais **sans autorité centrale** (contrairement au français).
- Réformes politiquement chargées : celle de Roosevelt (1906) abandonnée en quelques mois, projet rejeté par le Parlement britannique (1953).
@52 1 Le texte au-delà des mots
Deuxième partie : comment les phrases tiennent ensemble.
@53 2 La cohésion
La **cohésion** désigne les liens visibles entre les éléments d'un texte. Cinq classes de relations :
| Conjonction | « mais », « donc »
| Référence | « Marie... **elle** »
| Substitution | « Je veux **celui-là** »
| Ellipse | « Moi aussi. » (mots sous-entendus)
| Cohésion lexicale | reprise par un synonyme ou un mot du même thème
Les exemples du tableau sont des compléments.
@54 2 La cohérence
La **cohérence** est l'organisation logique du discours.
- Segmentation **non supervisée** en blocs de paragraphes.
- Segmentation **supervisée** avec des marqueurs de discours propres au domaine.
- Les relations forment une hiérarchie et relient même des phrases **non consécutives** : résultat, explication, parallélisme, élaboration, occasion.
@55 1 Arbre de relations de cohérence
Cinq phrases sur Ram : il va à la banque (S1), prend le train vers la boutique de Shyam (S2), veut acheter des vêtements (S3) car il n'en a pas pour la fête (S4), et veut aussi parler à Shyam (S5).
L'arbre montre : S4 **explique** S3 ; S5 est en **parallèle** avec ce bloc ; l'ensemble **explique** S2.
@56 3 L'ambiguïté à tous les niveaux
| Niveau | Français | Anglais
| **Graphémique** (une lettre, plusieurs sons) | lit, poire, maison | cat, father, about
| **Lexical** | les poules du couvent couvent | I saw her duck
| **Structurel** | il poursuit la jeune fille à vélo | I saw the man with the telescope
Les ambiguïtés s'accumulent à chaque étape du traitement et ne sont pas toujours résolubles, même par un humain.
@57 1 Texte, cotexte et contexte
Troisième partie.
@58 2 Cotexte ou contexte ?
- **Cotexte** : le texte qui entoure un passage.
- **Contexte** : la situation (qui lit, où, quel type de discours : ici un manuel de linguistique).
! La distinction cotexte / contexte est une question de définition facile à demander.
@59 1 Les niveaux de la communication
Cercles imbriqués, du plus petit au plus grand :
- **langue** : phonologie et graphie, lexico-grammaire, sémantique du discours ;
- **contexte social** : registre (la situation), genre (la culture).
@60 1 Le contexte, en détail
Le même schéma détaille le registre en trois dimensions (complément) : le **champ** (de quoi on parle), la **teneur** (relations entre les participants), le **mode** (canal : écrit, oral). Le principe de la p.59 suffit.
@61 2 Le texte : à retenir
- Un texte est une « super-phrase » organisée par des relations de cohérence.
- Il repose sur des systèmes graphiques propres à chaque langue.
- Son sens dépend du contexte social et discursif, et souvent de connaissances du monde implicites.
@62 1 Retour à la parole
Comment passer du texte à la parole et inversement.
@63 3 La chaîne de synthèse vocale (TTS)
~~~
texte
 → analyse du texte
 → normalisation
 → analyse phonétique
 → analyse prosodique
 → synthèse acoustique
 → génération de la forme d'onde
 → son
~~~
Les premières étapes (linguistiques) forment le **front-end**, les dernières le back-end (complément).
@64 3 La normalisation du texte
Préparer le texte : sigles, abréviations, nombres, symboles. Cela dépend de la **langue** et du **contexte**.
La phrase d'exemple contient « 13 Feb. », « Rt. Hon. », « MP », « 7.3-9.6% », « £20m », « #politics » : tout doit devenir des mots prononçables.
État de l'art : systèmes **hybrides** (modèles appris et règles d'experts).
@65 3 La chaîne de reconnaissance (ASR)
~~~
signal → extraction de caractéristiques (spectrogramme)
       → modèle acoustique (probabilité des caractères au cours du temps)
       → décodeur, aidé d'un modèle de langue
       → « Hello World »
~~~
On retrouve la même logique qu'en traduction statistique : un modèle de fidélité et un modèle de langue.
@66 2 La reponctuation
La sortie d'un ASR n'a ni majuscules ni ponctuation. On les rétablit (virgules, fins de phrases) avec des règles, des automates ou de l'apprentissage. Cela dépend de la langue.
@67 2 TTS et ASR : à retenir
- **TTS** (texte vers parole) : plusieurs blocs ; l'analyse linguistique est essentielle ; des paramètres acoustiques alimentent un **vocodeur**.
- **ASR** (parole vers texte) : dictionnaires et modèles de langue pour passer des sons aux mots, puis post-traitement (ponctuation).
@68 1 Sommaire : tâches et évaluation
Exemples de tâches puis stratégies d'évaluation.
@69 1 Exemples de tâches
Deux exemples : conversion graphème-phonème et prédiction de la prosodie.
@70 3 Graphème vers phonème (G2P)
Convertir une suite de **lettres en phonèmes**. (La diapo dit « prediction of a string of letters » ; c'est la prononciation qu'on prédit à partir des lettres.)
~~~
1. chercher le mot dans un lexique de prononciation
2. s'il est hors vocabulaire : un modèle prédit
~~~
- Le modèle apprend des règles selon le contexte, à partir de textes alignés avec leur prononciation.
- Difficulté : alignement **N vers M** (les lettres « eau » font un seul son).
- Méthodes : règles manuelles, **CRF** (champs aléatoires conditionnels).
@71 2 La prédiction de la prosodie
- Vue comme la prédiction d'une **suite de symboles** (pauses, accents).
- Dépend de la langue et parfois du locuteur.
- Modèles : HMM, CRF, n-grammes, réseaux de neurones.
- Permet d'adapter le style de parole et de contrôler l'expressivité.
@72 1 Stratégies d'évaluation
Deuxième partie.
@73 3 Évaluation objective et subjective
On évalue **chaque bloc** du système séparément.
| | Objective | Subjective
| Qui juge | un calcul automatique | des testeurs humains
| Avantage | rapide | mesure la perception réelle
| Limite | pas toujours adaptée | lente, dépend des testeurs
Paramètres d'un test subjectif : nombre d'échantillons et de testeurs, experts ou naïfs, formulation de la question, ordre des échantillons, environnement (studio, web, bruit).
@74 3 Les mesures
## Objectives
- **WER** et exactitude des mots (1 − WER) ; **PER**, le même sur les phonèmes.
- **Précision, rappel, F-mesure** (formules en complément) :
~~~
précision = VP / (VP + FP)     rappel = VP / (VP + FN)
F = 2 × précision × rappel / (précision + rappel)
~~~
- **Entropie** : degré d'imprévisibilité. **Perplexité** : à quel point un modèle probabiliste prédit mal un échantillon (plus basse = meilleur).
## Subjectives
- **MOS** : note moyenne de qualité sur une échelle fixe ; **DMOS** : note de dégradation.
- Préférence ou similarité, **MUSHRA** (plusieurs stimuli avec référence cachée et ancre), intelligibilité.
@75 3 Tâches et évaluation : à retenir
- Les technologies vocales sont évaluées tâche par tâche.
- **Subjectif** : opinion individuelle ; la conception du test est cruciale ; généralement des échelles.
- **Objectif** : sans humain, rapide mais difficile à adapter ; demande en général une **référence** ; distance (nombre d'erreurs) ou mesure probabiliste.
@76 1 Références
Début de la bibliographie.
@77 1 Références [1] à [10]
Sources des définitions et figures : communication, chaîne de la parole, appareil vocal, manuel Springer de traitement de la parole, API, syllabe, morphologie, linguistique.
@78 1 Références [11] à [19]
Linguistique textuelle, systèmes d'écriture, histoire de l'orthographe anglaise, cohésion et cohérence.
@79 1 Références [20] à [25]
Introduction au TAL (F. Yvon, en français, utile pour réviser), contexte, schémas TTS et ASR, prédiction de la ponctuation.
@80 1 Références [26] à [28]
Système phonatoire, structures de la voix, dictionnaire de Johnson (1755).
@81 1 Fin du cours d'introduction
Pour te tester : peux-tu expliquer le modèle source/filtre, la différence phonétique/phonologie, la chaîne TTS et la chaîne ASR sans regarder ?
`);
