# Vectris design

## The idea
**Power, from the ground up.** Everything that makes electricity starts as earth: sand, copper, iron and clay. Vectris turns it into power for people, uses as little as it can, and plans how it goes back. Every page should show at least one of three things: a material, a person or a place.

## The frame
A calm Chalk page with composed panels set into it. Nothing runs edge to edge.
- **Openings:** one sentence in two tones (`<Top>`), the point in Bark and the rest in grey, then a row of panels that fits the first screen. Each page has its own arrangement: `four`, `wide`, `flip`, `half`, `solo`.
- **Sections:** `<Say>` gives every heading the same two-tone sentence, with a button at its end if needed.
- **Panels:** 4px corners, different sizes side by side, never a row of identical cards. Stone (#E8E3DE) is the quiet panel. One copper panel (#AC5A27, dark enough for white words) leads a group.
- **Other colours** are for sections where each colour means something: the four layers, the four jobs, the four measures, the five project steps.
- **Endings:** one copper panel, one line, one button, then plain links. Only Home shows the giant name.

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
- Gradients appear inside panels only: copper (Home, endings), iron (Technology), clay (Contact).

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
A photo may appear on Home and on the page that owns it, and as dots in one page ending. Never twice on one page. Stock people are never presented as Vectris staff or customers.

## Logo
The name in Newsreader 400, tightly spaced, beside an icon of five dotted lines rising from one root: a seedling, a sunrise and a V. Always one flat colour. The dots grow as they rise and never touch. At scale the dots become windows onto a photo (`MarkWindow`), one large use per page at most.

## Spacing
Six values in `app/globals.css`, and nothing else:
- `--gut` page edge, `--space` between sections, `--gap` heading to content, `--col` between columns, `--tile` between tiles, `--pad` inside a tile.
- A picture and the controls that change it must fit on one 1440 x 900 screen.
- `.block` puts a section inside the page edge with the shared gap above it.
- No divider lines and no ruled tables. Separate things with space, colour or a picture. If a section is only a list of text, draw it.

## Shapes
Square photos and colour panels, 4px corners on controls. Buttons are a label and an arrow tile that join into one on hover: the label rolls, the arrow travels, one colour sweeps across both. Menu rows fill with Bark. Everything clickable must respond to hover, keyboard focus and touch.

## Motion
- **Six services (Solutions):** six panels of different sizes. The dotted picture is the largest thing in each, and its dots part around a cursor or finger.
- **How a project grows (Solutions):** one pinned town, in a tall panel, through five steps. The equipment is sketched, paid for, then built part by part, and the last step brings night and lit windows. The sky colour changes each step. Phones have their own tall drawing, with the homes above and the solar field and battery below, so the whole town is always in view.
- **563 million:** every dot is a million people. The copper ones are the 300 million that Mission 300 aims to reach.
- Gradients drift and bend towards the cursor. A grid of tiny dots grows near the cursor and stays away from small text (`data-quiet`).
- Headlines rise by word. Project photos open in five upright bars. A linked photo carries an arrow tile in its corner that unfolds into words on hover, while the other links fade back. No bars or colour over a photo on hover, no squares, no zoom. Pages change at once, with no cover or wipe between them.
- The top bar steps away while you scroll down and returns on any scroll up or tab key, so it never covers a heading or button.
- Nothing may move the words around it. Layout shift stays below 0.01 on every page.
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
