# CAHIER DES CHARGES
# TACTILE PATH DETECTION
### Détection des bandes podotactiles et analyse de la continuité des chemins de guidage

**Version :** 1.0  
**Statut :** En cours de développement  
**Type :** Projet académique – Traitement d'image et Computer Vision  
**Équipe :** Eliel et Nathan

---

# 1. PRÉSENTATION GÉNÉRALE DU PROJET

## 1.1. Contexte

Les bandes podotactiles sont des dispositifs installés dans les espaces publics afin de faciliter les déplacements des personnes aveugles ou malvoyantes.

Elles permettent notamment :
- De guider les déplacements grâce à des bandes comportant des reliefs parallèles.
- De signaler un danger ou un changement de situation grâce à des surfaces comportant des plots en relief.
- De faciliter l'orientation dans les espaces publics.

Cependant, leur apparence varie selon les matériaux, les couleurs, l'environnement, l'éclairage et leur état de conservation.

Le projet Tactile Path Detection vise à développer une application capable d'analyser des images de sols afin de détecter les surfaces podotactiles, de les caractériser et d'étudier la continuité des chemins de guidage.

## 1.2. Problématique

Comment exploiter les techniques de traitement d'image et d'analyse de texture pour identifier automatiquement les bandes podotactiles, distinguer leurs différentes formes et détecter les interruptions éventuelles des chemins de guidage ?

## 1.3. Objectif général

Concevoir une application web de traitement d'image permettant de détecter et de visualiser les surfaces podotactiles dans des images de sols, d'en analyser les caractéristiques et d'identifier les éventuelles discontinuités.

## 1.4. Objectifs spécifiques

1. Constituer une base d'images contenant des surfaces avec et sans bandes podotactiles.
2. Prétraiter les images afin d'améliorer leur qualité et leur exploitabilité.
3. Extraire des caractéristiques visuelles et descripteurs de texture.
4. Segmenter les surfaces podotactiles.
5. Identifier et localiser les régions correspondantes.
6. Distinguer les bandes de guidage des surfaces d'éveil.
7. Détecter les interruptions et anomalies éventuelles des chemins.
8. Comparer les résultats obtenus sur plusieurs images.
9. Développer une interface permettant de visualiser les résultats.

---

# 2. PÉRIMÈTRE FONCTIONNEL

## 2.1. Fonctionnalités principales

### F01 — Importation d'une image
L'utilisateur doit pouvoir :
- Sélectionner une image depuis son ordinateur.
- Envoyer l'image au système.
- Visualiser l'image originale.
- Obtenir un retour en cas de format non accepté ou de fichier invalide.

Formats envisagés : JPG, JPEG et PNG.

### F02 — Prétraitement
Le système doit pouvoir :
- Convertir une image en niveaux de gris lorsque nécessaire.
- Examiner les histogrammes.
- Améliorer le contraste.
- Appliquer différents filtres.
- Comparer les résultats des méthodes de prétraitement.

Techniques à étudier :
- Conversion RGB / HSV / Lab / niveaux de gris.
- Égalisation d'histogramme.
- CLAHE.
- Filtre gaussien.
- Filtre médian.
- Filtre bilatéral.

Le choix final des méthodes sera déterminé par les expérimentations.

### F03 — Extraction des caractéristiques de texture
Le système doit analyser les propriétés de texture des surfaces.

Techniques :
- Matrice de cooccurrence des niveaux de gris (GLCM).
- Descripteurs de Haralick.
- Contraste.
- Homogénéité.
- Énergie.
- Corrélation.
- Entropie.
- Analyse selon plusieurs directions.

Objectif : identifier les différences de texture entre les surfaces podotactiles et les sols ordinaires.

### F04 — Segmentation des surfaces podotactiles
Le système doit produire une carte ou un masque identifiant les régions susceptibles de correspondre aux bandes podotactiles.

Techniques envisagées :
- Seuillage.
- Segmentation basée sur les caractéristiques de texture.
- Segmentation par régions.
- Morphologie mathématique.
- Combinaison de plusieurs descripteurs.

### F05 — Détection et localisation des régions
Le système doit :
- Identifier les régions segmentées.
- Déterminer leurs contours.
- Localiser les surfaces candidates.
- Visualiser les régions détectées sur l'image originale.

### F06 — Classification des surfaces
Le système doit chercher à distinguer :
- Les bandes de guidage : reliefs parallèles.
- Les surfaces d'éveil : reliefs sous forme de plots.
- Les surfaces ordinaires : pavés, carrelage, grilles, plaques d'égout et autres textures.

La méthode de classification sera choisie après l'analyse des données et des caractéristiques disponibles.

### F07 — Analyse des interruptions
Le système doit chercher à détecter :
- Les interruptions dans un chemin tactile.
- Les zones manquantes.
- Les discontinuités entre différentes régions.
- Les dégradations susceptibles d'affecter la continuité visuelle du chemin.

Cette fonctionnalité constitue une analyse expérimentale de la continuité visuelle. Elle ne doit pas être présentée comme une certification de l'accessibilité réelle d'un espace.

### F08 — Visualisation des résultats
L'utilisateur doit pouvoir consulter :
- L'image originale.
- L'image prétraitée.
- Les caractéristiques extraites.
- Le masque de segmentation.
- Les régions détectées.
- La classification éventuelle.
- Les indicateurs de continuité.

---

# 3. ARCHITECTURE TECHNIQUE

## 3.1. Technologies retenues

| Composant | Technologie | Responsabilité |
|---|---|---|
| Frontend | React | Interface utilisateur |
| Langage frontend | TypeScript | Typage et structuration |
| Build frontend | Vite | Développement et compilation |
| Visualisation | Recharts | Graphiques et indicateurs |
| Backend | FastAPI | API et orchestration |
| Traitement d'image | OpenCV | Manipulation des images |
| Calcul scientifique | NumPy | Calcul matriciel |
| Traitement scientifique | SciPy | Opérations scientifiques |
| Texture | Mahotas | GLCM et Haralick |
| Visualisation expérimentale | Matplotlib | Figures des notebooks |
| Tests | Pytest | Validation du backend |

## 3.2. Architecture générale

Le système adoptera une architecture client-serveur.

```text
                 UTILISATEUR
                      |
                      v
              APPLICATION WEB
              React + TypeScript
                      |
                      v
                 API REST
                  FastAPI
                      |
                      v
             PIPELINE DE TRAITEMENT
                      |
       +--------------+--------------+
       |              |              |
       v              v              v
  Prétraitement   Analyse texture  Segmentation
   OpenCV           GLCM           OpenCV
       |              |              |
       +--------------+--------------+
                      |
                      v
              Détection des régions
                      |
                      v
           Classification et continuité
                      |
                      v
              Résultats structurés
                      |
                      v
              INTERFACE REACT
```

## 3.3. Organisation du dépôt

```text
tactile-path-detection/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── services/
│   │   ├── schemas/
│   │   └── main.py
│   ├── tests/
│   └── requirements.txt
│
├── data/
│   ├── tp_dataset/
│   ├── tp_640/
│   ├── photos_perso/
│   │   ├── avec_bandes/
│   │   └── sans_bandes/
│   ├── processed/
│   └── annotations/
│
├── notebooks/
│   ├── 01_dataset_audit.ipynb
│   ├── 02_annotation_audit.ipynb
│   ├── 03_image_exploration.ipynb
│   ├── 04_preprocessing.ipynb
│   ├── 05_glcm_haralick.ipynb
│   ├── 06_segmentation.ipynb
│   ├── 07_region_detection.ipynb
│   ├── 08_classification.ipynb
│   └── 09_path_continuity.ipynb
│
├── docs/
│   ├── cahier_des_charges.md
│   ├── architecture.md
│   └── methodology.md
│
├── outputs/
│   ├── figures/
│   ├── masks/
│   └── reports/
│
├── README.md
└── .gitignore
```

Les données volumineuses et les résultats intermédiaires ne doivent pas être poussés directement dans GitHub sans nécessité. Les versions des datasets doivent être documentées.

---

# 4. MÉTHODOLOGIE ET PHASES DE DÉVELOPPEMENT

Le projet sera réalisé progressivement. Chaque phase doit produire un livrable validé avant de passer à la suivante.

## PHASE 1 — Constitution et audit du dataset

### Objectif
Comprendre la structure, la qualité et le contenu des données.

### Travaux à effectuer

1. Explorer les dossiers `JPEGImages`, `GroundTruth` et `Index`.
2. Compter les images et les masques.
3. Examiner les formats.
4. Examiner les dimensions.
5. Vérifier la correspondance entre les images et les masques.
6. Examiner les valeurs des pixels des masques.
7. Identifier les classes présentes.
8. Visualiser plusieurs couples image/masque.
9. Vérifier le découpage entraînement, validation et test.
10. Identifier les doublons éventuels.

### Répartition

**Eliel**
- Exploration des images.
- Analyse des dimensions.
- Analyse des formats.
- Histogrammes et caractéristiques visuelles.

**Nathan**
- Exploration des annotations.
- Analyse des masques.
- Vérification des correspondances.
- Identification des classes.

### Livrables
- `01_dataset_audit.ipynb`
- `02_annotation_audit.ipynb`
- Synthèse commune du dataset.

### Critère de validation
Les images et annotations doivent être comprises, exploitables et associées correctement.

---

## PHASE 2 — Exploration et prétraitement

### Objectif
Étudier les images et déterminer les transformations qui améliorent leur exploitabilité.

### Travaux à effectuer

1. Étudier les espaces colorimétriques.
2. Examiner les histogrammes.
3. Étudier les variations de luminosité.
4. Comparer les méthodes d'amélioration du contraste.
5. Comparer les filtres de réduction du bruit.
6. Examiner l'effet des transformations sur les reliefs.
7. Déterminer les méthodes pertinentes.

### Expérimentations

- Niveaux de gris.
- HSV.
- Lab.
- Égalisation globale.
- CLAHE.
- Filtre gaussien.
- Filtre médian.
- Filtre bilatéral.

### Répartition

**Eliel**
- Exploration visuelle.
- Histogrammes.
- Comparaison des prétraitements.
- Implémentation des transformations retenues.

**Nathan**
- Analyse des masques après redimensionnement.
- Vérification de la conservation des annotations.
- Analyse de l'effet des transformations sur les zones annotées.
- Contribution à l'évaluation des résultats.

### Livrables
- `03_image_exploration.ipynb`
- `04_preprocessing.ipynb`
- Module de prétraitement réutilisable.

### Critère de validation
Une chaîne de prétraitement documentée, reproductible et adaptée aux images doit être retenue.

---

## PHASE 3 — Extraction des caractéristiques de texture

### Objectif
Identifier les caractéristiques permettant de distinguer les bandes podotactiles des sols environnants.

### Travaux à effectuer

1. Comprendre la matrice GLCM.
2. Calculer les matrices de cooccurrence.
3. Étudier plusieurs distances.
4. Étudier plusieurs directions.
5. Extraire les descripteurs de Haralick.
6. Comparer les caractéristiques entre bandes et sols.
7. Étudier les effets de l'orientation et de la perspective.
8. Étudier les caractéristiques des bandes de guidage et des surfaces d'éveil.

### Descripteurs à étudier

- Contraste.
- Homogénéité.
- Énergie.
- Corrélation.
- Entropie.
- Variance.
- Anisotropie directionnelle.

Des caractéristiques complémentaires de couleur et de forme pourront être étudiées.

### Répartition

**Eliel**
- Étude de l'organisation spatiale des textures.
- Analyse des orientations.
- Visualisation des résultats.
- Étude des différences entre les bandes et le sol.

**Nathan**
- Implémentation de GLCM.
- Extraction des descripteurs de Haralick.
- Calcul des caractéristiques selon plusieurs directions.
- Comparaison quantitative des descripteurs.

### Livrables
- `05_glcm_haralick.ipynb`
- Tableaux de caractéristiques.
- Figures comparatives.
- Module d'extraction de texture.

### Critère de validation
Les descripteurs retenus doivent présenter une capacité discriminante mesurable et être justifiés par les observations expérimentales.

---

## PHASE 4 — Segmentation des surfaces podotactiles

### Objectif
Identifier les pixels ou régions susceptibles d'appartenir aux surfaces podotactiles.

### Travaux à effectuer

1. Étudier les méthodes de seuillage.
2. Exploiter les caractéristiques de texture.
3. Combiner texture et couleur si pertinent.
4. Construire une carte de probabilité ou un masque.
5. Étudier le choix du seuil.
6. Appliquer les opérations morphologiques.
7. Comparer les résultats avec les masques de référence.

### Techniques à étudier

- Seuillage global et adaptatif.
- Segmentation basée sur les caractéristiques GLCM.
- Classification de pixels ou de petites régions.
- Ouverture morphologique.
- Fermeture morphologique.
- Suppression de petites régions.

### Répartition

**Eliel**
- Étude et comparaison des méthodes de segmentation.
- Expérimentation des seuils.
- Morphologie mathématique.
- Visualisation des masques prédits.

**Nathan**
- Préparation des caractéristiques pour la segmentation.
- Étude des méthodes de classification.
- Évaluation quantitative.
- Comparaison avec les annotations de référence.

### Livrables
- `06_segmentation.ipynb`
- Masques prédits.
- Tableaux de comparaison.
- Module de segmentation.

### Critère de validation
La segmentation doit être évaluée sur des données de test indépendantes, avec des métriques adaptées.

---

## PHASE 5 — Détection et localisation des régions

### Objectif
Transformer les masques en régions identifiables et exploitables.

### Travaux à effectuer

1. Identifier les composantes connexes.
2. Extraire les contours.
3. Calculer les dimensions des régions.
4. Étudier leur orientation.
5. Évaluer leur cohérence spatiale.
6. Superposer les régions détectées sur l'image originale.

### Répartition

**Eliel**
- Extraction et visualisation des régions.
- Analyse géométrique.
- Étude des contours.

**Nathan**
- Amélioration de la logique de détection.
- Contrôle des résultats.
- Tests des régions extraites.

### Livrables
- `07_region_detection.ipynb`
- Module d'extraction des régions.
- Figures de visualisation.

---

## PHASE 6 — Classification des types de bandes

### Objectif
Distinguer les bandes de guidage et les surfaces d'éveil.

### Classes envisagées

| Classe | Caractéristiques |
|---|---|
| Guidage | Reliefs linéaires et parallèles |
| Éveil | Reliefs ponctuels sous forme de plots |
| Sol ordinaire | Surface ne présentant pas les caractéristiques des bandes |

### Travaux à effectuer

1. Étudier les caractéristiques géométriques.
2. Analyser l'orientation des reliefs.
3. Étudier les descripteurs de texture.
4. Comparer les caractéristiques des deux types de bandes.
5. Déterminer les possibilités de classification.
6. Expérimenter une méthode de classification si les annotations le permettent.
7. Évaluer les résultats.

### Répartition

**Eliel**
- Analyse des formes et orientations.
- Étude des structures linéaires et ponctuelles.
- Visualisation des classifications.

**Nathan**
- Étude des caractéristiques discriminantes.
- Expérimentation des méthodes de classification.
- Évaluation des performances.

### Livrables
- `08_classification.ipynb`
- Module de classification.
- Matrice de confusion et résultats d'évaluation.

### Critère de validation
Les performances doivent être mesurées sur des exemples annotés correspondant réellement aux deux classes.

---

## PHASE 7 — Détection des interruptions

### Objectif
Analyser la continuité spatiale des chemins de guidage.

### Travaux à effectuer

1. Étudier la disposition spatiale des régions détectées.
2. Identifier les segments successifs.
3. Analyser les distances entre les régions.
4. Détecter les ruptures éventuelles.
5. Étudier les zones manquantes.
6. Distinguer une interruption réelle d'une erreur de détection.
7. Visualiser les discontinuités.

### Répartition

**Eliel**
- Analyse géométrique de la continuité.
- Étude des distances et orientations.
- Détection expérimentale des ruptures.

**Nathan**
- Vérification des régions détectées.
- Analyse des erreurs.
- Évaluation des interruptions sur les exemples annotés.

### Livrables
- `09_path_continuity.ipynb`
- Module d'analyse de continuité.
- Exemples de chemins continus et interrompus.

### Limite
Une seule image permet d'analyser une continuité visible dans cette image. Elle ne permet pas nécessairement de reconstituer le parcours réel d'un piéton dans l'espace.

---

## PHASE 8 — Intégration dans l'application web

### Objectif
Rendre les traitements accessibles à travers une interface web.

### Fonctionnalités frontend

- Importation d'images.
- Affichage de l'image originale.
- Affichage des images transformées.
- Visualisation des masques.
- Visualisation des régions.
- Affichage des résultats de classification.
- Affichage des indicateurs de continuité.
- Gestion des erreurs.

### Fonctionnalités backend

- Réception des images.
- Validation des fichiers.
- Appel des modules de traitement.
- Exécution de la chaîne d'analyse.
- Retour des résultats au format JSON.
- Gestion des erreurs.
- Tests des endpoints.

### Répartition

**Eliel**
- Développement React.
- Composants d'importation.
- Interface de visualisation.
- Graphiques et indicateurs.
- Intégration frontend.

**Nathan**
- Structuration de l'API FastAPI.
- Intégration des modules de traitement.
- Gestion des endpoints.
- Validation des requêtes.
- Tests backend.

**Travail commun**
- Contrats d'échange JSON.
- Tests de bout en bout.
- Correction des problèmes d'intégration.

### Livrable
Application web fonctionnelle permettant d'analyser une image et de visualiser les résultats.

---

## PHASE 9 — Évaluation et validation finale

### Objectif
Évaluer objectivement la qualité des résultats.

### Métriques à étudier

**Segmentation**
- Intersection over Union (IoU).
- Dice coefficient.

**Classification**
- Accuracy.
- Precision.
- Recall.
- F1-score.
- Matrice de confusion.

**Détection des interruptions**
- Précision des interruptions détectées.
- Rappel des interruptions.
- F1-score, si les interruptions disposent d'annotations de référence.

### Protocole expérimental

1. Séparer les données d'entraînement, de validation et de test.
2. Réserver le test à l'évaluation finale.
3. Éviter les doublons entre les ensembles.
4. Documenter les paramètres expérimentaux.
5. Comparer les méthodes.
6. Examiner les faux positifs et les faux négatifs.
7. Présenter les limites des résultats.

### Livrables
- Tableaux de performances.
- Figures comparatives.
- Analyse des erreurs.
- Rapport d'expérimentation.

---

# 5. RÉPARTITION GÉNÉRALE DES RESPONSABILITÉS

La répartition est fondée sur les responsabilités principales, mais les deux membres doivent comprendre l'ensemble de la chaîne.

| Phase | Eliel | Nathan |
|---|---|---|
| Dataset | Audit des images | Audit des annotations |
| Prétraitement | Analyse et implémentation | Contrôle des masques et validation |
| Texture | Analyse visuelle et orientation | GLCM et Haralick |
| Segmentation | Méthodes et morphologie | Classification et évaluation |
| Régions | Géométrie et visualisation | Contrôle et tests |
| Classification | Analyse des formes | Méthodes et performances |
| Interruptions | Continuité spatiale | Vérification et évaluation |
| Frontend | Responsable principal | Relecture et tests |
| Backend | Intégration et tests | Responsable principal |
| Rapport | Rédaction et figures | Méthodologie et résultats |
| Présentation | Démonstration | Présentation technique |

Les deux membres doivent effectuer des revues croisées du code et participer aux décisions scientifiques.

---

# 6. ORGANISATION GIT ET COLLABORATION

## 6.1. Branches

| Branche | Utilisation |
|---|---|
| main | Version stable |
| develop | Intégration |
| feature/frontend | Interface React |
| feature/preprocessing | Prétraitement |
| feature/texture-analysis | Analyse de texture |
| feature/segmentation | Segmentation |

Les branches supplémentaires pourront être créées si le volume de travail le justifie.

## 6.2. Règles de collaboration

1. Chaque fonctionnalité doit être développée dans sa branche.
2. Les commits doivent avoir des messages explicites.
3. Les fonctionnalités doivent être testées avant fusion.
4. Les branches fonctionnelles sont fusionnées dans `develop`.
5. `main` ne reçoit que des versions validées.
6. Les fichiers volumineux ne doivent pas être ajoutés sans nécessité.
7. Les notebooks doivent être nettoyés et accompagnés d'explications.
8. Les expériences doivent être reproductibles.

## 6.3. Convention de commits

Exemples :

```bash
git commit -m "feat: implement image preprocessing"
git commit -m "feat: extract Haralick texture features"
git commit -m "feat: add tactile surface segmentation"
git commit -m "fix: correct mask loading"
git commit -m "test: add segmentation evaluation tests"
git commit -m "docs: update technical documentation"
```

---

# 7. ORGANISATION DES DONNÉES

## 7.1. Dataset principal

Le TP-Dataset constitue la base expérimentale principale.

Il doit être conservé dans son organisation originale afin de préserver les correspondances entre les images, les masques et les éventuelles métadonnées.

## 7.2. Données complémentaires

Les photos personnelles et les images collectées en ligne seront stockées séparément.

Elles serviront notamment à examiner :
- Les conditions d'éclairage différentes.
- Les matériaux variés.
- Les bandes abîmées.
- Les bandes sales ou mouillées.
- Les sols ordinaires pouvant entraîner des confusions.
- Les conditions rencontrées dans les rues de Rabat.

## 7.3. Traçabilité

Un fichier `sources.csv` devra contenir :

```text
filename,source,author,license,url
```

Les données complémentaires ne doivent pas être mélangées au jeu de test officiel sans protocole explicite.

---

# 8. CRITÈRES GÉNÉRAUX DE QUALITÉ

Le projet sera considéré comme correctement réalisé lorsque les conditions suivantes seront satisfaites :

- Les données sont organisées et documentées.
- Les images et masques sont correctement associés.
- Les transformations sont reproductibles.
- Les caractéristiques de texture sont calculées et interprétées.
- Les surfaces podotactiles sont segmentées.
- Les régions sont localisées et visualisées.
- Les méthodes de classification sont évaluées lorsque les annotations le permettent.
- La continuité est analysée sur des exemples pertinents.
- Les résultats sont mesurés avec des métriques adaptées.
- L'application web fonctionne.
- Les limites scientifiques sont présentées.
- Le code et les résultats sont documentés.

---

# 9. RISQUES ET LIMITES

| Risque | Conséquence | Mesure de prévention |
|---|---|---|
| Dataset insuffisant | Faible généralisation | Données complémentaires |
| Mauvaises annotations | Évaluation incorrecte | Audit des masques |
| Déséquilibre des classes | Biais du modèle | Analyse et rééquilibrage |
| Variations d'éclairage | Erreurs de détection | Comparaison des prétraitements |
| Perspective | Déformation des textures | Analyse multi-échelle et orientation |
| Sols texturés | Fausses détections | Exemples négatifs |
| Mauvaise intégration | Application instable | Contrats API et tests |
| Fuites de données | Résultats trop optimistes | Séparation rigoureuse des ensembles |

---

# 10. LIVRABLES FINAUX

Conformément au sujet, le projet devra fournir :

## Livrable 1 — Application
Une application web permettant d'importer une image, d'exécuter les traitements et de visualiser les résultats.

## Livrable 2 — Code source
Un dossier organisé comprenant :
- Les scripts Python.
- Les modules de traitement.
- Le backend FastAPI.
- Le frontend React.
- Les tests.
- Les notebooks expérimentaux.
- Les fichiers README et documentation.

## Livrable 3 — Rapport technique
Le rapport devra présenter :
1. Le contexte et la problématique.
2. Les objectifs.
3. Le dataset.
4. La méthodologie.
5. Les techniques de traitement d'image.
6. L'analyse GLCM et Haralick.
7. La segmentation.
8. La classification.
9. La détection des interruptions.
10. Les résultats expérimentaux.
11. Les limites.
12. Les perspectives.

## Livrable 4 — Présentation orale
Une présentation avec :
- Le contexte.
- La problématique.
- L'architecture.
- Les techniques utilisées.
- Les résultats.
- Une démonstration de l'application.
- Les limites et perspectives.

---

# 11. ORDRE DE PRIORITÉ

Les phases doivent être suivies dans cet ordre :

| Priorité | Phase | Condition de passage |
|---|---|---|
| P0 | Audit du dataset | Images et masques compris |
| P1 | Prétraitement | Méthodes comparées et justifiées |
| P2 | Analyse GLCM | Descripteurs étudiés |
| P3 | Segmentation | Résultats mesurés |
| P4 | Détection des régions | Régions exploitables |
| P5 | Classification | Classes évaluables |
| P6 | Continuité | Méthode testée |
| P7 | Application web | Intégration fonctionnelle |
| P8 | Validation finale | Résultats et rapport prêts |

Une phase ne doit pas être déclarée terminée simplement parce que son code existe. Elle doit avoir été exécutée, testée, documentée et validée.

---

# 12. PREMIÈRE ÉTAPE À EXÉCUTER

Le projet commence par l'audit du dataset.

**Eliel :**
- Créer `01_dataset_audit.ipynb`.
- Explorer les images.
- Étudier leurs dimensions, formats et propriétés visuelles.

**Nathan :**
- Créer `02_annotation_audit.ipynb`.
- Explorer les masques.
- Identifier les classes et les valeurs.
- Vérifier les associations entre images et annotations.

**Validation commune :**
- Mettre en commun les résultats.
- Valider la structure des données.
- Définir le protocole expérimental.
- Passer à la phase de prétraitement.

---

**Principe directeur du projet :**

Chaque choix technique doit être justifié par une observation, une expérimentation ou une mesure. Le but n'est pas seulement de produire une application qui affiche des zones détectées, mais de construire une démarche de traitement d'image reproductible, mesurable et scientifiquement défendable.