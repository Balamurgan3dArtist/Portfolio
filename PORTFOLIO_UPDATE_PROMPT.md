# Update Balamurugan Karmuhil’s portfolio

Work in the existing GitHub Pages portfolio. Read DESIGN.md first. Improve the experience for a director reviewing animation work and a collaborator evaluating AR projects. Make it possible to identify the artist, watch a representative shot, understand his contribution and contact him in a few interactions.

The homepage already implements the fixed navigation, split masthead, rotating role, scattered still board, search pill, tools strip, horizontal showcase and green/orange chapter dividers. Retain those pieces and the original media. Keep index.html, gallery.html, style.css, script.js and gallery.js working under the /Portfolio/ base path. Work through the priorities below in order.

## 1. Make the opening identify the artist and lead to his strongest work

The accessible H1 names Balamurugan, but the biggest visible graphic reads “3D Generalist.” His name appears in the smaller introduction. Replace the two-line job title with the original **Bala** wordmark specified in DESIGN.md. Keep “Balamurugan Karmuhil” visible beside it. A suitable introduction is “Balamurugan Karmuhil / 3D animator & VFX artist / I also build AR experiences.” If retaining the rotating role, give assistive technology one stable equivalent.

Keep the yellow preview tile and Watch reel action. Both reel entry points should open the same verified piece. The masthead currently uses gallery/Reels/Reels-1.mp4, which also appears as archive reel 01. Inspect it before labeling it a career showreel. If it is an individual clip, use its actual subject as the player title. Add a poster frame showing the strongest pose, a visible play affordance, and a nearby text link directly to the OH BUTTERFLY! feature. A first-time visitor should be able to open a finished project before scrolling through the tools strip.

## 2. Let the project imagery demonstrate the contribution

| Current evidence | Requested edit |
|---|---|
| The opening process strip puts an architectural floorplan, a warrior image and a film poster under sequential production labels. | Use a single shot’s actual stages when available. With the existing mixed assets, use independent captions such as “Architectural layout,” “Character study” and “OH BUTTERFLY! poster.” Reserve “final frame” for an actual frame. |
| OH BUTTERFLY! already has separate feature-film and lyrical-video entries, watch links and four archive stills. | Lead the film chapter with one verified production still, the project title, Balamurugan’s specific credited contribution and the watch link. Keep the lyrical-video credit distinct. Use the poster as supporting artwork. |
| The AR sequence assigns plane detection, placement and final-view labels to floorplan and building asset files. | Inspect each asset. Use a real device capture for any tracking or placement claim. If captures are unavailable, show the verified models as asset studies and describe the interaction in text. |
| The work grid mixes AR entries with animation under “Selected Animation & VFX Works.” | Rename the grid “Selected projects,” or move AR into its dedicated chapter while preserving search access. Keep medical animation, campaign work, character work and the full archive reachable. |

Give each featured project a short sentence answering “What did Bala make?” Use only supported credits. In the archive, distinguish character studies from client commissions. Replace generic reel numbers with descriptive titles where the footage establishes the subject. Keep email prominent and retain working contact links.

## 3. Make homepage search match the archive promise

The homepage filters nine project cards using a literal substring. The archive separately indexes 94 items, including nine videos. “Batman” appears in the board and gallery catalog but has no matching project card. The homepage empty-state gallery link currently drops the query, even though gallery.js reads the q parameter.

- Label the two scopes clearly. Keep the fast project filter. On submit or on zero project matches, offer “Search archive for ‘Batman’” using gallery.html?q=Batman, generated with URLSearchParams. Preserve multiword and special-character queries and the existing category links.
- Rename “94 Archive Stills” to “94 archive items,” and derive count labels from the catalog where practical. Keep the home and floating inputs synchronized. Remove the hidden floating controls from keyboard navigation with inert or equivalent focus management.
- Curate board suggestions against their images. The “AR LANDMARKS” set includes car and nest files, and “GAME ENVIRONMENTS” includes bikes and character studies. Use accurate names such as “Architecture studies” and “Game assets” when those are what the files show. Every displayed suggestion should lead to relevant work.

## 4. Fix keyboard and motion behavior before tuning animation

- The board creates clickable divs inside an aria-hidden layer. For thumbnails that open media, use labeled buttons in an exposed layer. Pause group replacement while a thumbnail has focus. Keep purely decorative images out of the tab sequence.
- The homepage lightbox handles Escape and locks scrolling, but its open/close functions do not move or restore focus. On both pages, move focus into the modal, contain Tab and Shift+Tab, close on Escape, stop playback and restore focus to the opener. Test archive next/previous within filtered results.
- Desktop reduced-motion mode skips the horizontal showcase script while CSS keeps a clipped, 200vw track. Reuse the stacked mobile showcase layout for reduced motion at every width. Both panels and their links must be visible in normal reading order. Render the reel poster on load for this preference and allow deliberate playback.
- The still board rebuilds ten eager image elements per cycle. Pause cycling outside the viewport and in a background tab. Reuse slots where practical, reserve aspect ratios and decode incoming frames before switching. Test with throttling before adding animation complexity.

## 5. Verify the result

| Test | Pass condition |
|---|---|
| Desktop, 1,348 × 936 | Compare a settled frame with DESIGN.md. Inspect the 58 px nav, mark silhouette, 24 px gutters, centered 656 × 72 px search shell and mirrored chapter halves. Record intentional differences. |
| Phone, 390 px and 320 px | Name and roles fit, menu and search work by touch, project media stays within the viewport, and the floating search leaves the contact action reachable. |
| Search | “Butterfly” finds the film project. “Batman” reaches its gallery series in one action with the query retained. A nonsense query gives an empty state and Clear restores results. |
| Keyboard and reduced motion | Open and close a reel without the mouse. Focus returns to its trigger. Hidden search controls are skipped. Both showcase panels remain readable on desktop. |
| Media and routing | Open the film video, film-still and reels deep links, a medical sequence and a filtered gallery lightbox under /Portfolio/. Verify asset filename case and actual playback. |
| Handoff | List changed files, checks performed and any missing footage, font or credit requiring the artist’s input. Leave publishing to the owner. |

**Review basis.** The findings above come from the deployed homepage and gallery HTML, CSS and JavaScript, compared with the supplied DESIGN.md. Exact rendered spacing, device behavior and playback quality require browser testing during implementation.

[Live portfolio](https://balamurgan3dartist.github.io/Portfolio/) · [Live gallery](https://balamurgan3dartist.github.io/Portfolio/gallery.html)
