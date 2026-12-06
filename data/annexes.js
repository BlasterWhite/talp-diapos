NOTE('annexes', String.raw`
@1 3 TTS en bref : le problème
Annexe « TTS in a nutshell » : le même schéma à travers les époques. Au départ, une boîte noire : **un texte en entrée, de la parole en sortie**.
@2 3 L'époque HMM
| Brique | Réalisation
| Encodeur | **arbres de décision** (questions de contexte)
| Alignement | **HMM**
| Décodeur | **gaussiennes**
| Rendu | vocodeur à traitement du signal
Voir synthèse vocale p.35-56.
@3 3 L'époque DNN
**Encodeur et décodeur deviennent des réseaux** (en rose). L'alignement reste un HMM et le rendu un traitement du signal. Voir p.59-67.
@4 3 L'époque séquence à séquence
Tout est neuronal : l'alignement est fait par l'**attention** (diagonale), le rendu par un **vocodeur neuronal**. On ajoute l'**identité du locuteur** pour choisir la voix. Voir p.68-98.
@5 2 Nouvelle architecture
La boîte est vidée avant de présenter l'approche par codec et modèle de langue.
@6 3 Encoder en tokens
Deux encodeurs transforment le **texte** et un **extrait audio** en suites de tokens ; un décodeur retransforme des tokens audio en son.
@7 3 Le modèle de langue sur codes audio
Au milieu, un **modèle de langue** prédit les tokens audio suivants, P(X | x1, ..., xn). C'est le principe de VALL-E (p.102-103).
! Résumé à retenir : arbres + HMM, puis DNN + HMM, puis attention + vocodeur neuronal, puis modèle de langue.
@8 3 Reconnaissance et synthèse : l'arbre des méthodes
## Synthèse (à droite)
Mécanique → formants → HMM → DNN → (WaveNet) → séquence à séquence → modèles de langue. Branche parallèle « par l'exemple » : diphones → sélection d'unités. La synthèse articulatoire est seulement mentionnée.
## Reconnaissance (à gauche)
Comparaison de modèles types → HMM → HMM + WFST → HMM + DNN → CTC + DNN et séquence à séquence → hybride, et apprentissage auto-supervisé.
## Les parallèles
HMM, puis DNN, puis séquence à séquence apparaissent des deux côtés.
`);
