# Vectris design

## The idea
**Power, from the ground up.** Everything that makes electricity starts as earth: sand, copper, iron and clay. Vectris turns it into power for people, uses as little as it can, and plans how it goes back. Every page should show at least one of three things: a material, a person or a place.

## Colour
The main colours follow the thinking of a reference the founder likes (an out-of-focus, warm landscape). Our gradients are our own: skies, ridges and pools of light drawn in code in `lib/ground.ts`. Do not trace, sample or reuse the reference image.

| Earth (main) | | Living (secondary) | |
|---|---|---|---|
| Bark, text | #2A1A11 | Moss, dark sections | #1F2F22 |
| Umber | #6B4426 | Fern, main button | #8DB878 |
| Copper | #A5632F | Lichen, people | #CBE2BE |
| Sand | #D8BC9A | Sage | #A9B388 |
| Blush | #EADBD0 | Rain, water and sky | #B4C6D8 |
| Chalk, page | #F4F2F1 | Ember, one small spot only | #D9774A |

- Text on a colour uses Bark. Secondary text uses that colour's own `--soft`, checked at 4.5:1 or better.
- No bright red and yellow together. That is the oil-company look.
- Gradients: dawn (Home), sand, copper, iron, clay, leaf (land), dusk (footer).

## Graph colours
Sun #C98F33, battery #5A95DA, backup #D14B55, on Moss only. Checked for colour blindness. Each colour always means the same source.

## Type
- **Inter Tight 300**, tracked in to about -0.06em: headlines and material names.
- **Newsreader 300**: sentences about people, land and mission.
- **Geist Mono 13px**: data, times and sources only.
- Never bold.
- All three are open source under the SIL Open Font License 1.1: free for commercial use, on the web and in print. The fonts themselves may not be sold on their own.

## Dot pictures
Equipment is modelled and lit in 3D, then drawn as dots on a fixed grid: small dots for light, big dots for shade. The pictures live in `public/dots` as tiny images where each pixel is one dot's size. Show one with `<Halftone name="truck" />`.
- They stand still. Dots part around a cursor or finger, then settle. Nothing follows the cursor.
- Bark dots on light colours, Chalk dots on dark ones. Do not mix in icons or stock 3D.
- Keep them large. One per section.
- Photos can be redrawn as dots too: brighter means a bigger dot, in Chalk on a dark gradient. This is how every page ends.

## Photos
One photo, one job. A photo may appear on a teaser and on the page it leads to, and as dots in one page ending. Nowhere else. Stock people are never presented as Vectris staff or customers.

## Endings
Every page except Contact closes on its own full-screen line, button and dot picture (`closings` in `lib/content.ts`), above the shared links. Only Home shows the giant name.

## Logo
The name in Newsreader 400, tightly spaced, beside an icon of five dotted lines rising from one root: a seedling, a sunrise and a V. Always one flat colour. The dots grow as they rise and never touch. At scale the dots become windows onto a photo (`MarkWindow`), one large use per page at most.

## Spacing
Six values in `app/globals.css`, and nothing else:
- `--gut` page edge, `--space` between sections, `--gap` heading to content, `--col` between columns, `--tile` between tiles, `--pad` inside a tile.
- Every section opens with `<Head>`: a large heading on the left (eight parts), its line of text and button together on the right (four parts), level with the heading's last line. Numbers, articles and the footer keep the same split.
- One heading on a page may break the pattern and run the full width (`<Head wide>`): Home projects and Technology jobs.
- A picture and the controls that change it must fit on one 1440 x 900 screen.
- Full-width colour is for heroes, pinned scenes and dark bands. Everything else sits inside the page edge with `--space` around it.
- No divider lines and no ruled tables. Separate things with space, colour or a picture. If a section is only a list of text, draw it.

## Shapes
Square photos and colour panels, 4px corners on controls. Buttons are a label and an arrow tile that join into one on hover: the label rolls, the arrow travels, one colour sweeps across both. Menu rows fill with Bark. Everything clickable must respond to hover, keyboard focus and touch.

## Motion
- **Signature:** the hero landscape. A whole power network builds from the ground up, once, in dots, with its parts labelled.
- **Six services (Home):** scrolling moves through them, so it works the same on a phone. Flowing lines only, no pictures: 54 lines that swell and thin in folds, breathe slowly, and carry bright beads of power.
- **Six services (Solutions):** one full-screen poster each: a very large name, one sentence, the dotted picture, one row of facts, one button. Each poster slides over the last. Everything must fit on a 1280 x 680 laptop.
- **How a project grows (Solutions):** one full-screen town through five steps. The equipment is sketched, paid for, then built part by part, and the last step brings night and lit windows. The sky colour changes each step. Phones have their own tall drawing, with the homes above and the solar field and battery below, so the whole town is always in view.
- **563 million:** every dot is a million people. Scrolling lights the 300 million that Mission 300 aims to reach.
- Gradients drift and bend towards the cursor. A grid of tiny dots grows near the cursor and stays away from small text (`data-quiet`).
- Line drawings show what each service does: gather, hold, share, carry, count, watch (`lib/flows.ts`).
- Headlines rise by word. Project photos open in five upright bars. A linked photo carries an arrow tile in its corner that unfolds into words on hover, while the other links fade back. No bars or colour over a photo on hover, no squares, no zoom. Pages change at once, with no cover or wipe between them.
- The top bar steps away while you scroll down and returns on any scroll up or tab key, so it never covers a heading or button.
- Nothing may move the words around it. Photo pills open inside space that is already kept for them. Layout shift stays below 0.01 on every page.
- Entrances finish within about a second, and dot pictures load one screen ahead, so nothing is half-drawn on arrival.
- Reduced motion, missing WebGL and "Pause motion" must all leave a complete page.

- Text that is not clickable never moves on hover.

## The day graph
For people who are not technical: one time, one plain sentence, one battery, and stacked dots, one column per half hour. The sun or moon stands straight above the time it shows, and the sky changes with it. The day plays once by itself. No kW, kWh or percentages of capacity.

## Words
Plain and short. Admit that clean power still starts with digging. Never claim zero impact, invent results, or call a reference design a finished project.

## Brand kit
`Vectris brand kit/` holds the designs, mockups, colours, type scale, gradients and images for Figma. It is separate from the website.

## Photo credits (Unsplash licence)
- sand: Alexey O
- copper: Zizi zi
- iron: Fernando Dolinsky
- clay: Random Institute
- potter: Random Institute
- portrait: Belinda Amoah
- soil: Gabriel Jimenez
- mist: Zetong Li
- hills: Spencer DeMera
- river: Manu Alesanco
- mangrove: Curioso Photography
- panels: Michael Pointner
- pylons: Geon George
- village: Kay Boadi
- nairobi: imsogabriel
- market: Ali Mkumbwa
- engineer: Sikwe Scarter
- roofers: David Geneugelijk
- healthcare: Piron Guillaume
- substation: American Public Power Association
- redearth: Henrique Felix
- lagos: Omotayo Kofoworola

The people pictured are not Vectris staff or customers. Replace with your own photography when you have it.
