# Prompts des images

Chaque bloc correspond à un emplacement photo du site. Les schémas, la carte, les icônes, le favicon et l'image de partage (`public/og-image.png`) sont déjà faits en code ou générés depuis le logo : ils n'ont pas besoin de prompt.

**Mode d'emploi**

1. Générez l'image avec le prompt et le prompt négatif du bloc.
2. Exportez-la en WebP (qualité 75 à 80, idéalement moins de 250 Ko) aux dimensions indiquées.
3. Enregistrez-la à l'emplacement exact indiqué. Elle remplace le visuel technique au prochain build, sans modifier le code.

Pour garder l'unité d'un même reportage, utilisez le même outil et le même réglage de style pour toutes les images.

## Accueil et pages générales

### 1. `public/images/accueil/hero.webp`

- **Fichier :** `public/images/accueil/hero.webp`
- **Emplacement :** Accueil, fond de la section d'ouverture (affichée en transparence sous un voile bleu marine)
- **Format :** 1920×1080, 16:9

**Prompt**

```text
Wide view of a reinforced concrete building structure under construction on the edge of Fès, Morocco. Bare columns, slabs and starter bars form a strong rhythm on the right two thirds of the frame, with the low hills around Fès and the pale ochre city far in the background. Left third kept simple and dark enough to place text over it. Low three-quarter angle, 24mm lens, just after sunrise, deep blue shadows. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 2. `public/images/le-bureau/bureau.webp`

- **Fichier :** `public/images/le-bureau/bureau.webp`
- **Emplacement :** Le Bureau, section « Qui sommes-nous ? »
- **Format :** 1200×900, 4:3

**Prompt**

```text
Interior of a modern engineering design office in the Ville Nouvelle of Fès, Morocco. Long light-wood tables with large structural drawings, two monitors showing abstract line drawings out of focus, rolled plans in a rack, a tall 1930s-style window with soft daylight. Two engineers seen from behind, slightly blurred, discussing a plan. Eye-level shot, 35mm lens, tidy and lived-in, white walls with a navy accent wall. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 3. `public/images/le-bureau/outils.webp`

- **Fichier :** `public/images/le-bureau/outils.webp`
- **Emplacement :** Le Bureau, section « Moyens et outils »
- **Format :** 1200×900, 4:3

**Prompt**

```text
Close three-quarter view of an engineer's desk: a large reinforced concrete floor plan with fine lines, a metal scale ruler, a mechanical pencil and a calculator, and a monitor behind showing a wireframe model of a building structure, softly out of focus. One hand resting on the plan, no face visible. 50mm lens, shallow depth of field, side window light, cool white and navy tones. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 4. `public/images/recrutement/equipe.webp`

- **Fichier :** `public/images/recrutement/equipe.webp`
- **Emplacement :** Recrutement, visuel d'en-tête
- **Format :** 1200×900, 4:3

**Prompt**

```text
Small team of four Moroccan engineers, women and men, gathered around a large table covered with construction drawings in a bright office, photographed from behind and from the side so that no face is identifiable. One person points at a detail on the plan. Plain shirts in navy, white and grey. Slightly elevated angle, 35mm lens, natural window light, collaborative and focused mood. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

## Expertises

### 5. `public/images/expertises/etudes-prealables.webp`

- **Fichier :** `public/images/expertises/etudes-prealables.webp`
- **Emplacement :** Expertise « Études préalables », visuel d'en-tête
- **Format :** 1200×900, 4:3

**Prompt**

```text
Surveying a building plot before any construction: a total station on its tripod in the foreground on dry ground with sparse olive trees, gentle hills of the Fès region in Morocco behind, a surveyor seen from behind at a distance holding a prism pole. Low angle, 35mm lens, wide empty site, clear pale sky. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 6. `public/images/expertises/etudes-de-faisabilite.webp`

- **Fichier :** `public/images/expertises/etudes-de-faisabilite.webp`
- **Emplacement :** Expertise « Études de faisabilité », visuel d'en-tête
- **Format :** 1200×900, 4:3

**Prompt**

```text
Three white architectural massing models of the same site shown side by side on a table, each with a different building layout, next to a site plan and a scale ruler. The models are simple foam board volumes with thin shadows. Slightly high angle, 50mm lens, soft daylight from the left, pale grey background with one navy surface. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 7. `public/images/expertises/cahiers-des-charges.webp`

- **Fichier :** `public/images/expertises/cahiers-des-charges.webp`
- **Emplacement :** Expertise « Cahiers des charges », visuel d'en-tête
- **Format :** 1200×900, 4:3

**Prompt**

```text
Neatly organised technical documents on a desk: a thick bound specification file with blank cover, navy folders, loose sheets with illegible blurred paragraphs and tables, a fountain pen and a folded plan. Overhead three-quarter angle, 50mm lens, shallow depth of field so that nothing is readable, soft window light. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 8. `public/images/expertises/etudes-d-execution.webp`

- **Fichier :** `public/images/expertises/etudes-d-execution.webp`
- **Emplacement :** Expertise « Études d'exécution », visuel d'en-tête
- **Format :** 1200×900, 4:3

**Prompt**

```text
Detail of dense steel reinforcement in a beam and column joint on a building site in Morocco, before concrete is poured. Precise stirrup spacing, tying wire, plywood formwork edges, blurred concrete columns behind. Close three-quarter angle, 50mm lens, soft daylight, steel in cool grey-blue tones with light rust. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 9. `public/images/expertises/ordonnancement.webp`

- **Fichier :** `public/images/expertises/ordonnancement.webp`
- **Emplacement :** Expertise « Ordonnancement », visuel d'en-tête
- **Format :** 1200×900, 4:3

**Prompt**

```text
Elevated view of a well-organised building site in Morocco with several phases visible at once: foundations on the left, concrete columns in the centre, a finished masonry facade on the right, a tower crane above and tidy storage areas. A few workers very small in the distance. High vantage point, 28mm lens, clear morning light with long soft shadows. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 10. `public/images/expertises/coordination.webp`

- **Fichier :** `public/images/expertises/coordination.webp`
- **Emplacement :** Expertise « Coordination », visuel d'en-tête
- **Format :** 1200×900, 4:3

**Prompt**

```text
Site meeting inside an unfinished concrete building in Fès, Morocco: five people seen from behind and from the side around an improvised table with unrolled plans, ducts and cable trays visible on the ceiling above them. Daylight enters through the open facade. Eye-level, 35mm lens, faces turned away or in shadow, calm working atmosphere. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 11. `public/images/expertises/pilotage.webp`

- **Fichier :** `public/images/expertises/pilotage.webp`
- **Emplacement :** Expertise « Pilotage de projet », visuel d'en-tête
- **Format :** 1200×900, 4:3

**Prompt**

```text
Project manager seen from behind standing on an upper concrete slab, holding a tablet and looking over a nearly finished contemporary building and its landscaped surroundings in Morocco. White facade with subtle mashrabiya-inspired screens. Wide composition, 28mm lens, person in the left third, soft morning light, open pale blue sky. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 12. `public/images/expertises/aide-a-la-decision.webp`

- **Fichier :** `public/images/expertises/aide-a-la-decision.webp`
- **Emplacement :** Expertise « Aide à la prise de décision », visuel d'en-tête
- **Format :** 1200×900, 4:3

**Prompt**

```text
Meeting table seen from above with two alternative structural drawings placed side by side, coloured blue markers, material samples of concrete, steel and stone, and the hands of three people comparing the options. No faces. Overhead angle, 35mm lens, even soft daylight, light wood and navy tones. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 13. `public/images/expertises/barrages.webp`

- **Fichier :** `public/images/expertises/barrages.webp`
- **Emplacement :** Expertise « Hydraulique & barrages », visuel d'en-tête
- **Format :** 1200×900, 4:3

**Prompt**

```text
Concrete gravity dam in a valley of the Middle Atlas, Morocco, with a spillway and a calm deep blue reservoir behind it. Cedar-covered slopes and limestone outcrops on both sides. Elevated three-quarter angle, 35mm lens, clear morning light, strong sense of scale, believable engineering details such as joints, guardrails and gates. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

## Références (carte et page du projet)

### 14. `public/images/references/equipement-scolaire-fes.webp`

- **Fichier :** `public/images/references/equipement-scolaire-fes.webp`
- **Emplacement :** Référence « Étude de structure d'un équipement scolaire », Fès, catégorie Structure
- **Format :** 1600×1200, 4:3 (sujet centré, recadrage large sur la page du projet)

**Prompt**

```text
Contemporary three-storey public school in Fès, Morocco, recently completed. Exposed concrete frame, white rendered walls, deep sun-shading fins and an open courtyard with a covered gallery and young trees. No children, no signs. Eye-level three-quarter view from the courtyard, 28mm lens, main subject centred in the middle band of the frame. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 15. `public/images/references/amenagement-urbain-meknes.webp`

- **Fichier :** `public/images/references/amenagement-urbain-meknes.webp`
- **Emplacement :** Référence « Aménagement d'un axe urbain », Meknès, catégorie VRD & hydraulique
- **Format :** 1600×1200, 4:3 (sujet centré, recadrage large sur la page du projet)

**Prompt**

```text
Newly redeveloped urban avenue in Meknès, Morocco: fresh asphalt, wide pale stone pavements, tree line, drainage channel, new street lights and low ochre buildings with arcades. Traditional ramparts in the far background. A few distant pedestrians from behind. Slightly elevated view along the axis, 35mm lens, road surface and kerbs in sharp detail, subject centred. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 16. `public/images/references/residence-commerces-fes.webp`

- **Fichier :** `public/images/references/residence-commerces-fes.webp`
- **Emplacement :** Référence « Résidence et commerces de proximité », Fès, catégorie Bâtiment
- **Format :** 1600×1200, 4:3 (sujet centré, recadrage large sur la page du projet)

**Prompt**

```text
Five-storey contemporary residential building with ground floor shops in the Ville Nouvelle of Fès, Morocco. White and sand-coloured render, recessed balconies with fine metal screens, glazed shopfronts without any lettering, palm and orange trees on the pavement. Street corner three-quarter view, 28mm lens, straight verticals, building centred. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 17. `public/images/references/ouvrage-hydraulique-ifrane.webp`

- **Fichier :** `public/images/references/ouvrage-hydraulique-ifrane.webp`
- **Emplacement :** Référence « Ouvrage de régulation hydraulique », Ifrane, catégorie VRD & hydraulique
- **Format :** 1600×1200, 4:3 (sujet centré, recadrage large sur la page du projet)

**Prompt**

```text
Small concrete flow regulation structure on a mountain stream near Ifrane in the Middle Atlas, Morocco: weir, steel sluice gates, stone-lined channel and a narrow service walkway. Cedar forest and green meadow around it, clear running water. Three-quarter view from the bank, 35mm lens, cool fresh light, structure centred. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 18. `public/images/references/rehabilitation-taza.webp`

- **Fichier :** `public/images/references/rehabilitation-taza.webp`
- **Emplacement :** Référence « Réhabilitation d'un bâtiment existant », Taza, catégorie Structure
- **Format :** 1600×1200, 4:3 (sujet centré, recadrage large sur la page du projet)

**Prompt**

```text
Mid-twentieth-century masonry and concrete building in Taza, Morocco, during rehabilitation. Scaffolding covers half of the facade, steel props support an arcade, repaired cracks and fresh lime render contrast with the aged walls. The Rif foothills are visible behind. Eye-level three-quarter view, 35mm lens, facade centred. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 19. `public/images/references/pole-administratif-meknes.webp`

- **Fichier :** `public/images/references/pole-administratif-meknes.webp`
- **Emplacement :** Référence « Pôle administratif de proximité », Meknès, catégorie Pilotage
- **Format :** 1600×1200, 4:3 (sujet centré, recadrage large sur la page du projet)

**Prompt**

```text
Contemporary low-rise administrative centre in Meknès, Morocco: two sober volumes in pale stone and white concrete joined by a glazed entrance hall, a shaded forecourt with steps and a ramp, geometric screens inspired by Moroccan patterns. No flags, no signs. Frontal view slightly off axis, 28mm lens, entrance centred. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 20. `public/images/references/voirie-fes-nord.webp`

- **Fichier :** `public/images/references/voirie-fes-nord.webp`
- **Emplacement :** Référence « Voirie et réseaux d'un secteur résidentiel », Fès, catégorie VRD & hydraulique
- **Format :** 1600×1200, 4:3 (sujet centré, recadrage large sur la page du projet)

**Prompt**

```text
Road and utility works in a new hillside residential district north of Fès, Morocco. Open trench with blue water pipes and grey sewer pipes laid on a sand bed, precast concrete manholes, compacted road base and new kerbs, low houses and hills behind. An excavator parked in the distance, no people in the foreground. View along the trench, 35mm lens, pipes centred. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```

### 21. `public/images/references/batiment-activites-fes.webp`

- **Fichier :** `public/images/references/batiment-activites-fes.webp`
- **Emplacement :** Référence « Bâtiment d'activités et locaux techniques », Fès, catégorie Bâtiment
- **Format :** 1600×1200, 4:3 (sujet centré, recadrage large sur la page du projet)

**Prompt**

```text
Light industrial building near Fès, Morocco, combining a steel-framed hall and a two-storey office block. Navy metal cladding, pale concrete base, large loading doors, rooftop technical units, clean forecourt. No lettering. Three-quarter exterior view, 28mm lens, clear sky, building centred. Photorealistic professional architecture and engineering photography, full-frame camera, natural perspective with straight verticals, clean soft morning daylight, crisp detail, realistic materials. Cool restrained colour grading with navy and blue accents, neutral whites, slightly desaturated warm tones, calm and precise mood, consistent with a single photo shoot.
```

**Negative prompt**

```text
no text, no letters, no logos, no watermarks, no signage, no distorted faces, no people looking at camera, no hard hat cliché portraits, no cartoon style, no illustration, no 3D render look, no oversaturated colours, no lens flare, no deformed hands, no impossible structures
```
