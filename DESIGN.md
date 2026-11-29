# Balamurugan · Portfolio design specification

**Reference edition · 29 November 2026**  
Build the public portfolio homepage against the light desktop presentation of [Flim](https://flim.ai/). The first screen has two distinct compositions. On white, a large graphic mark faces a compact introduction across a wide empty middle. Immediately below, a centered search control stays still while groups of images change around it. Preserve this order, the empty space and the changing scale of the images.

**How to read the dimensions.** Desktop measurements below are rounded rendered CSS pixels from a 1,348 px content area with a 936 px viewport height. Section coordinates use document space. Image coordinates use the board’s top-left corner. Text, assets and destinations under “Portfolio” are design decisions. Mobile dimensions and animation timings labeled “target” are implementation starting points. Exact breakpoint thresholds, authored easing curves and frame timings remain unverified.

## Desktop composition

| Element | Reference geometry | Portfolio implementation |
|---|---|---|
| Navigation | Fixed at top, stacking level 10. Height 58 px. Inner left/right margins 24 px. Five evenly distributed link slots followed by compact utilities. | Home, Work, Animation, Interactive, About. Work can disclose project categories. Right edge holds Reel and a filled Contact link. Use a tiny green right-pointing triangle before the active item. |
| Masthead | White band from y=58 to 361. Content starts at y=110, with 52 px above and below. Twelve equal columns inside 24 px margins with 24 px gutters. | Mark spans columns 1–4. Introduction starts in column 9 and spans three columns. Both align to the top. Align the introduction text to its own left edge. |
| Visible mark | Graphic occupying approximately 417 × 150 px at x=24. The accessible H1 sits separately from the drawn logo. | Make an original **Bala** mark with a similar width and ink coverage. Use “Balamurugan” for the accessible H1. Proof the lettering at the actual box size. A long full-name string set at a fixed font size produces a different silhouette. |
| Introduction | Three short lines of ~26 px text in a 307 px column. One inline role changes. The CTA begins at x=907, y=241. | Suggested lines: “Balamurugan” / “I work in [Animation.]” / “From sketch to screen.” Cycle the middle term through Animation, AR and Games. Reserve space for the longest line. |
| Reel action | Black 183 × 68 px container, radius 8 px. Yellow 52 × 52 px preview at an 8 px inset, radius 4 px. Label starts 16 px after preview. | Use a frame or muted loop from the reel, “Watch reel” in white mono, and a real reel destination. |
| Search board | Edge-to-edge grid panel, y=361–1061, height 700 px. Form centered at x=346, y=675, 656 × 72 px. | Keep the entire form over the middle of the board. Show rotating project queries and still groups. Clip thumbnails at the board edge. |
| Credits | Starts 180 px below the board. Centered mono caption, then the 34 px-high logo track 58 px below the caption. Another 180 px before the introduction. | Use genuine credits or a clearly titled tools strip with Blender, Unity, Godot and After Effects. Use monochrome marks, comfortable lateral spacing and a continuous track. |

## Type and surfaces

| Role | Family / weight | Desktop specimen |
|---|---|---|
| Chapter display | Swizzy 500 | 119.59 px / 102.85 px, –2.39 px tracking. Tight multi-line blocks. The earlier 125 px sample is a useful nearby size for larger screens. |
| Masthead introduction | Swizzy 500 | 26.43 px / 26.43 px. Preserve the three baselines while changing the inline word. |
| Navigation, eyebrows and small actions | PP Neue Montreal Mono 400 | 12 px / 12 px, tracking 0.72 px, uppercase. |
| Search | PP Neue Montreal Mono 400 | 14.26 px / 14.26 px, tracking 0.86 px, uppercase. |
| Base / fallback text | Arial 400 | 16 px base. Explicitly apply the display face to editorial text. |

Load the matching families when available to the portfolio. For a temporary build, use Arial for the display and IBM Plex Mono or a system monospace for labels. Compare the longest heading wrap, cap height and button text width after font loading. Fallback metrics affect the comparison.

| Surface | Value | Placement |
|---|---|---|
| Ink and paper | `#141414` and `#fff` | Wordmark, small filled action, dark chapter field, reversed chapter type. White masthead and white search submit. |
| Grid ground | `#f5f5f5` | Hero board. Draw 1 px horizontal and vertical lines every 32 px using ink at 10% opacity. Retain the plain white space outside the board. |
| Green | `#30a81d` | Large first chapter graphic. The draft’s deeper green `#21935b` is a working token for the small active indicator. |
| Orange | `#ff8400` | Large second chapter graphic on the opposite side. |
| Yellow | `#fecc33` | Reel-preview tile. |
| Neutral surfaces | `#e9e9e9`, `#d9d9d9` | Secondary neutral tokens retained from the uploaded palette. The resting search shell reads light gray against the board. |

## The image board

Use four sets of ten stills, one set per search suggestion. Choose different views of a single subject within each set so a query change has a visible result. Suggested sets are character animation, AR landmarks, game environments and Blender process. Select each frame’s crop manually. Mix portraits, squares and wide frames. Images have a 16 px corner radius, with the picture running to the edge. Keep the central control above the image layer.

The following is **one sampled arrangement**, in CSS pixels. The stable anchor is the center. Set its horizontal position as a fraction of 1,348 and vertical position as a fraction of 700. Sizes vary with the group and phase of the transition.

| Slot | Center x, y | Sample width × height |
|---|---:|---:|
| Left middle | 115, 171 | 186 × 115 |
| Bottom center | 675, 680 | 243 × 146 |
| Right edge | 1260, 241 | 266 × 266 |
| Small inner left | 498, 191 | 89 × 55 |
| Bottom right | 1219, 681 | 82 × 103 |
| Small inner right | 1015, 173 | 91 × 54 |
| Lower left | 224, 571 | 266 × 164 |
| Lower right | 1029, 521 | 164 × 164 |
| Upper left | 344, 40 | 129 × 129 |
| Upper center | 756, 80 | 252 × 252 |

The search shell has a 160 px radius, 32 px left inset, and 8 px inset around its trailing action. The white submit capsule is about 130 × 56 px with a 64 px radius. The homepage also contains a 432 × 72 px fixed search variant, centered 24 px above the viewport bottom. Portfolio target: introduce the compact version after the board control scrolls away. Use one shared query and one active focus target across both presentations. Submit filters the portfolio by title, tool or discipline. Show a clear action and a useful empty state. Command+/ or Control+/ focuses the visible input.

## Page sequence below the board

| Reference section | Desktop landmark | Portfolio content and composition |
|---|---|---|
| Editorial introduction | y≈1,525. A short eyebrow and large statement lead into an extended scrolling section. | Introduce the artist’s practice in one sentence. Use original drawing, blockout and final-render material as the imagery. |
| Two-panel showcase | First slider viewport at y≈2,867, one viewport high. The second panel starts one viewport to the right. First display starts 24 px from the left and spans about 757 px. Floating forms include circles, rectangles, a triangle, a hexagon and pills. | Panel one introduces Selected Work, with a compact description and a project link. Use discipline names inside the movable shapes. Panel two pairs a multi-line statement with a media composition on the right. Use vertical scroll progress to reveal the adjacent panel. |
| First chapter divider | y≈5,207, height 936 px. Left half green with a grid and centered near-black circle about 614 px across. Right half near-black. White type block x≈796, width 528 px. | “Animation” eyebrow, a short two- or three-line title, then one supporting sentence. Keep the graphic dominant even with a short project title. |
| First project feature | y≈6,323, height 1,244 px. Left heading begins x=24, width ≈638 px, 100 px below section start. Editorial copy and a link accompany the media modules. | Present a character or short-film shot. Pair a blocking pass with the final render. Use the reference’s smaller labeled demonstration modules for process frames. |
| Second chapter divider | y≈7,747, height 936 px. Reverse the halves. Text begins at x=24 in a 528 px column. Orange grid fills the right half. | Introduce AR and games. Match the first chapter’s typography and visual weight. |
| Second project feature | y≈8,863, height 1,407 px. Starts with a large left heading and copy, then three labeled media moments. | Use AR Landmark Explorer or a game project. Show one interaction across three frames, for example plane detection, model placement and the final view. |
| Footer | y≈10,451. Upper grid starts 128 px down, statement left, contact area right. Grouped links follow. The closing mark spans 1,300 px between 24 px margins. | Repeat the role treatment. Replace the newsletter with a working contact action. Group real links by work, about and social. End with the original portfolio mark enlarged across the page. |

The y-values describe one desktop rendering. Preserve section relationships through grid, padding and viewport units. Allow project copy to determine local section height. The temporary promotional ribbon and cookie dialog belong to the reference site’s operations.

## Motion and interaction

The desktop reference exposed masked word/line elements, a changing inline role, four groups of images with changing opacity and displayed size, rotating search suggestions, a duplicated credits track, adjacent showcase panels and a physics layer. The timings below are **portfolio targets** for reproducing those effects. Use the media and type hierarchy above as the resting state.

| Trigger | Choreography | Portfolio timing target |
|---|---|---|
| Initial paint | Reserve all dimensions first. Reveal intro words through clipped line boxes, then reveal the reel label. Bring the board thumbnails in from their individual centers. Keep the grid stationary. | Text travels from 100% below its baseline to rest over 480 ms, stagger 35 ms. Start image reveals after 200 ms. |
| Role cycle | Mask only the changing term. Move the outgoing word up and the incoming word up from below. Anchor surrounding lines and the CTA. | Hold 2.2 s, transition 350 ms. |
| Search suggestion cycle | Retire the current image group by reducing scale and opacity. Expand the next group around its anchors while replacing the ghost query. Keep the real input stationary. Suspend suggestions while focused or populated. | Hold 3.2 s. Exit 220 ms, enter 450 ms, per-image stagger 25 ms. Use ease-out on entrance. |
| Credit strip in view | Translate one complete sequence horizontally, backed by an identical sequence for a seamless wrap. Hide the duplicate from assistive technology. | Constant linear speed, starting at 40 px/s. Pause out of view. |
| Scrolling through showcase | Tie the adjacent panel’s horizontal displacement to local vertical scroll progress. Decorative shapes move independently behind interactive content. Release the section once the second panel is readable. | Map progress 0–1 to one panel width. Reverse continuously on upward scroll. |
| Navigation and controls | Keep the top navigation visible. Give Work an anchored disclosure and visible open state. Use a visible focus ring. Reel, project links and contact activate through keyboard or pointer. | Target 160 ms for hover and focus color transitions. Escape closes disclosures and returns focus. |
| Reduced motion | Show a complete still group, one role and a stationary credit strip. Stack the showcase panels in reading order. Use a poster and play control for reel media. | Immediate transitions. All links and search remain usable. |

## Responsive implementation targets

The desktop measurements are the reference anchor. The following breakpoints are proposed for the portfolio.

| Viewport | Layout |
|---|---|
| 1,024 px and wider | Twelve columns. Keep 24 px margins and gutters. Keep wordmark and role block aligned at the top. Preserve the color/text half-splits and the centered search. |
| 768–1,023 px | Use 20 px margins and 16 px gutters. Give the role block four columns. Collapse navigation to a menu when labels collide. Scale display type to fit each chapter half. |
| Below 768 px | Use 16 px margins and a four-column grid. Stack the mark, role block and reel CTA. Keep the board full bleed, about 480 px high. Show six outer anchors around a center pill with 16 px side insets. Hide the shortcut hint on touch. Stack the showcase panels. Put each colored chapter graphic above its text. |
| 320–390 px | Use a compact text submit label. Keep the input shrinkable and the submit target at least 44 px high. Let footer links flow into two columns and the closing mark fit the full inner width. |

### CSS anchors

```css
:root {
  --ink: #141414;
  --paper: #fff;
  --canvas: #f5f5f5;
  --green: #30a81d;
  --orange: #ff8400;
  --yellow: #fecc33;
  --display: Swizzy, Arial, sans-serif;
  --mono: "PP Neue Montreal Mono", "IBM Plex Mono", monospace;
}
.editorial-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 24px;
  margin-inline: 24px;
}
.board {
  position: relative;
  display: grid;
  place-items: center;
  height: 700px;
  overflow: clip;
  background-color: var(--canvas);
  background-image:
    linear-gradient(0deg, rgb(20 20 20 / 10%) 1px, transparent 1px),
    linear-gradient(90deg, rgb(20 20 20 / 10%) 1px, transparent 1px);
  background-size: 100% 32px, 32px 100%;
}
.chapter-title {
  font: 500 clamp(52px, 8.87vw, 144px)/.86 var(--display);
  letter-spacing: -.02em;
}
.ui-label {
  font: 400 12px/1 var(--mono);
  letter-spacing: .06em;
  text-transform: uppercase;
}
```

## Fidelity checks for the implementation

1. Compare a settled frame at 1,348 × 936 CSS px after fonts load. Align the nav baseline, both masthead anchors, board top, pill center and chapter split. Target a maximum 2 px difference for fixed-size components and 1% for fluid columns.
2. Compare the board at the beginning, midpoint and end of a group change. Its grid and search box should line up in all three frames. Check the intentional clipping at the upper, lower and right edges.
3. Compare both chapter dividers and footer as well as the first fold. Check the graphic/text reversal, three-line title wraps, chapter height and bottom mark width.
4. Test 390 px and 768 px layouts with the longest role and project name. Check menu focus return, search submission, empty results, reel playback and reduced motion.
5. For a pixel-level sign-off, overlay captures of the built portfolio and reference at identical viewport, zoom, scroll and motion phase. Compare geometry separately from the intentionally different words, logo and stills. This document records the desktop reference and build targets. Final render parity requires the implemented portfolio.
