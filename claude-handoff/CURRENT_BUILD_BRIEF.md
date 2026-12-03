# Current Build Brief — HBS Foundation Staircase

## Scope
Build only the Foundation prototype. Do not build the advanced app, scoring, AI assessment, 23 indicators, or database/login/payment features.

## HBS ten-level sequence
The original level sequence from highest to lowest is:
1. Inspired — प्रेरित
2. Confident — आत्मविश्वासी
3. Disengaged — उदासीन
4. Resistant — प्रतिरोधी
5. Irritated — चिढ़ा हुआ
6. Guarded — सतर्क
7. Anxious — चिंतित
8. Sympathetic-withdrawn — सहानुभूति के साथ पीछे हटना
9. Sorrowful — शोकाकुल
10. Numb — भावशून्य

For the physical staircase, reverse the display direction: **Numb is the lowest step; Inspired is the highest step**. The bottom-to-top order is Numb, Sorrowful, Sympathetic-withdrawn, Anxious, Guarded, Irritated, Resistant, Disengaged, Confident, Inspired. Preserve these names and Hindi translations exactly. Do not replace Disengaged with Neutral.

## Eight approved selectable characters

### Adults aged 30–50
1. Modern Professional — male, 35–42; clean-shaven, neat contemporary hairstyle, smart-casual shirt and trousers.
2. Friendly Everyday Man — male, 40–48; short groomed beard, polo/casual shirt and jeans/trousers.
3. Experienced Traditional Man — male, 45–50; neat moustache, slight salt-and-pepper hair, kurta or traditional-casual shirt.
4. Working Professional Woman — female, 35–42; shoulder-length/neatly styled hair, formal or smart-casual kurta/trousers.
5. Homemaker — female, 40–48; naturally styled hair, comfortable cotton kurta and dupatta.
6. Sporty Active Woman — female, 40–48; realistic active adult build, sports T-shirt, track pants and sneakers.

### Young working professionals aged 20–30
7. Young Male Working Professional — male, 24–28; clean-shaven, contemporary hair, smart-casual shirt, chinos/trousers, professional shoes; optional laptop/office bag. Must look employed/workplace-ready, not a schoolboy or college student.
8. Young Female Working Professional — female, 23–28; contemporary hairstyle, smart-casual top or contemporary kurti, trousers, professional shoes; optional laptop/work bag. Must look workplace-ready, not a schoolgirl or college student.

## Visual and interaction requirements
- Premium polished 3D-cartoon-inspired Indian adult character style; not childish/comic.
- Eight clearly distinct faces, hairstyles, body builds and clothing.
- Participant explicitly selects one character; never infer choice from name, gender or profile.
- Selected character appears on the 10-step staircase and moves when a level is selected.
- All eight characters support all ten states (80 combinations) through reusable, parameter-driven expression/body-language components. Do not create 80 unrelated images.
- Keep character identity, clothes, hairstyle and proportions consistent across levels.
- Provide level selection by clicking steps and previous/next controls.
- Provide a close-up Face & Eyes view showing eye openness, eyelids, eyebrow position, gaze direction, mouth, facial tension and head angle.
- Responsive desktop/tablet/mobile layout; readable labels; no flashing/strobe effects.
- Facial expressions/body language are illustrative observation cues, not proof of a person's thoughts, intentions, honesty or trustworthiness.

## Implementation approach
First inspect the existing code and propose architecture. The previous orbital Galaxy implementation is legacy and should not dictate the new design. Prefer reusable, modular components and local assets. If the existing stack cannot deliver genuine 3D character assets, state the limitation and propose a realistic approach; do not present primitive placeholder SVGs as finished 3D art.

## Required test cases
- All eight characters selectable.
- All ten levels in correct order.
- Character changes and expression states update correctly.
- Character identity remains consistent.
- Face & Eyes view opens, updates, and closes.
- Responsive desktop, tablet, mobile; no overlapping/cropped text or horizontal overflow.
- No broken assets or console errors.
