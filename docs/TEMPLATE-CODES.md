# Template codes

Every order email from the website requirement form starts with a **DESIGN CODE** such as `T41-L40-P0-LV-realestate`.

| Part | Meaning |
|---|---|
| T41 | Template number shown on the card in the Design Studio (T01 to T51) |
| L40 | Template key: the layout function that draws this template (see table below) |
| P0 | Colour set number (index into PAL in assets/data.js) |
| LV | Animation: ST static, SU subtle, LV lively |
| realestate | Business type id (photos are in assets/photos/biz/<id>-0 to -6) |

The email also has an **Open this exact design** link that reopens the same design on the Preview step of the Design Studio.

## How to build a customer website from a design code

1. Open the link in the email to see the exact design with the customer's business type and colours.
2. Find the template key in the table below. Its layout function and styles are in the files listed.
3. Copy that layout into a new standalone site, then replace the sample text, services and photos with the customer's answers from the same email.
4. Show the customer a preview before publishing.

## All templates

| No. | Key | Name | Group | What it looks like | Layout code | Styles |
|---|---|---|---|---|---|---|
| T01 | L1 | Luxe Cinematic | Animated | Full-screen photo · elegant serif | assets/studio.js → function L1 | assets/site.css (.S.L1) |
| T02 | L2 | Aurora Glass | Animated | Futuristic glass · dark glow | assets/studio.js → function L2 | assets/site.css (.S.L2) |
| T03 | L3 | Bright Market | Static & fast | Bold, friendly · easy to order | assets/studio.js → function L3 | assets/site.css (.S.L3) |
| T04 | L4 | Horizon Editorial | Static & fast | Magazine style · layered photos | assets/studio.js → function L4 | assets/site.css (.S.L4) |
| T05 | L13 | Bento Grid | Animated | Modern tiles · bold type | assets/templates-plus.js → function L13 | assets/templates-plus.css (.S.L13) |
| T06 | L14 | Heritage | Static & fast | Indian motifs · arched photos | assets/templates-plus.js → function L14 | assets/templates-plus.css (.S.L14) |
| T07 | L15 | Split Showcase | Static & fast | Colour panel · numbered services | assets/templates-plus.js → function L15 | assets/templates-plus.css (.S.L15) |
| T08 | L16 | Photo Story | Animated | Big photos · booking card | assets/templates-plus.js → function L16 | assets/templates-plus.css (.S.L16) |
| T09 | L17 | Playful Pop | Animated | Bright, rounded · bouncy stickers | assets/templates-plus.js → function L17 | assets/templates-plus.css (.S.L17) |
| T10 | L18 | Minimal Mono | Static & fast | Quiet, typographic · very fast | assets/templates-plus.js → function L18 | assets/templates-plus.css (.S.L18) |
| T11 | L19 | Shop Pro | Static & fast | Online shop · prices and cart | assets/templates-plus.js → function L19 | assets/templates-plus.css (.S.L19) |
| T12 | L5 | Hologram AR | Animated | AR viewfinder · live markers | assets/templates-fx.js → function L5 | assets/templates-fx.css (.S.L5) |
| T13 | L6 | Neon Grid | Animated | Cyber grid · glowing neon | assets/templates-fx.js → function L6 | assets/templates-fx.css (.S.L6) |
| T14 | L7 | Orbit Portal | Animated | Glowing portal · orbit rings | assets/templates-fx.js → function L7 | assets/templates-fx.css (.S.L7) |
| T15 | L8 | Holo Panels | Animated | Floating 3D glass panels | assets/templates-fx.js → function L8 | assets/templates-fx.css (.S.L8) |
| T16 | L9 | Command HUD | Animated | Futuristic control dashboard | assets/templates-fx.js → function L9 | assets/templates-fx.css (.S.L9) |
| T17 | L10 | Liquid Chrome | Animated | Glossy chrome · liquid light | assets/templates-fx.js → function L10 | assets/templates-fx.css (.S.L10) |
| T18 | L11 | Spatial Depth | Animated | Layered depth · spatial cards | assets/templates-fx.js → function L11 | assets/templates-fx.css (.S.L11) |
| T19 | L12 | Data Stream | Animated | Light streams · digital type | assets/templates-fx.js → function L12 | assets/templates-fx.css (.S.L12) |
| T20 | L20 | Glass Dock | Interactive & Futuristic | Frosted glass · floating sidebar | assets/templates-fx.js → function L20 | assets/templates-fx.css (.S.L20) |
| T21 | L21 | Exploded Layers | Interactive & Futuristic | 3D layers spread as you scroll | assets/templates-fx.js → function L21 | assets/templates-fx.css (.S.L21) |
| T22 | L22 | Agency Studio | Interactive & Futuristic | Huge type · glass navbar · scroll reveals | assets/templates-fx.js → function L22 | assets/templates-fx.css (.S.L22) |
| T23 | L23 | 3D Carousel | Interactive & Futuristic | A ring of photos turning in 3D | assets/templates-fx.js → function L23 | assets/templates-fx.css (.S.L23) |
| T24 | L24 | Photo Tunnel | Interactive & Futuristic | Your photos form a 3D tunnel | assets/templates-fx.js → function L24 | assets/templates-fx.css (.S.L24) |
| T25 | L25 | Lava Blobs | Interactive & Futuristic | Glossy lava blobs · bold headline | assets/templates-fx.js → function L25 | assets/templates-fx.css (.S.L25) |
| T26 | L26 | Day & Night | Interactive & Futuristic | Before / after hero · day to night | assets/templates-fx.js → function L26 | assets/templates-fx.css (.S.L26) |
| T27 | L27 | Product Launch | Interactive & Futuristic | Apple-style launch · big spec numbers | assets/templates-fx.js → function L27 | assets/templates-fx.css (.S.L27) |
| T28 | L28 | Sci-fi HUD | Interactive & Futuristic | Cinematic stage · dial · icon rail | assets/templates-fx.js → function L28 | assets/templates-fx.css (.S.L28) |
| T29 | L29 | Split-flap Board | Interactive & Futuristic | Headline flips like an airport board | assets/templates-fx.js → function L29 | assets/templates-fx.css (.S.L29) |
| T30 | L30 | Spotlight | Interactive & Futuristic | A torch beam reveals the photo | assets/templates-fx.js → function L30 | assets/templates-fx.css (.S.L30) |
| T31 | L31 | Aurora Lines | Interactive & Futuristic | Flowing line waves · aurora glow | assets/templates-fx.js → function L31 | assets/templates-fx.css (.S.L31) |
| T32 | L32 | Glass Shatter | Interactive & Futuristic | Photo assembles from glass shards | assets/templates-fx.js → function L32 | assets/templates-fx.css (.S.L32) |
| T33 | L33 | Photo Trail | Interactive & Futuristic | A trail of photos sweeps across | assets/templates-fx.js → function L33 | assets/templates-fx.css (.S.L33) |
| T34 | L34 | Cloth Flag | Interactive & Futuristic | Hero photo waves like a flag | assets/templates-fx.js → function L34 | assets/templates-fx.css (.S.L34) |
| T35 | L35 | Fluid Smoke | Interactive & Futuristic | Swirling smoke · editorial headline | assets/templates-fx.js → function L35 | assets/templates-fx.css (.S.L35) |
| T36 | L36 | Fill-up | Interactive & Futuristic | Headline fills up like a glass | assets/templates-fx.js → function L36 | assets/templates-fx.css (.S.L36) |
| T37 | L37 | Sunset Scroll | Interactive & Futuristic | Sky turns from day to sunset | assets/templates-fx.js → function L37 | assets/templates-fx.css (.S.L37) |
| T38 | L38 | Bold Poster | Interactive & Futuristic | Giant condensed type · poster red | assets/templates-fx.js → function L38 | assets/templates-fx.css (.S.L38) |
| T39 | L39 | Lamp Glow | Interactive & Futuristic | A lamp beam lights the headline | assets/templates-fx.js → function L39 | assets/templates-fx.css (.S.L39) |
| T40 | L40 | Portfolio | Interactive & Futuristic | Big serif name · journey timeline | assets/templates-fx.js → function L40 | assets/templates-fx.css (.S.L40) |
| T41 | L41 | Product Dial | Interactive & Futuristic | Product stage · ring of choices | assets/templates-fx.js → function L41 | assets/templates-fx.css (.S.L41) |
| T42 | L42 | Product Spin | Interactive & Futuristic | Giant word · spinning showcase | assets/templates-fx.js → function L42 | assets/templates-fx.css (.S.L42) |
| T43 | L43 | Cinematic Film | Interactive & Futuristic | Letterbox film · slow camera moves | assets/templates-fx.js → function L43 | assets/templates-fx.css (.S.L43) |
| T44 | L44 | Build-up | Interactive & Futuristic | Photo rises floor by floor | assets/templates-fx.js → function L44 | assets/templates-fx.css (.S.L44) |
| T45 | L45 | Step Story | Interactive & Futuristic | Numbered steps · a slow pour | assets/templates-fx.js → function L45 | assets/templates-fx.css (.S.L45) |
| T46 | L46 | Sky Flight | Interactive & Futuristic | Sunset clouds · a plane flies by | assets/templates-fx.js → function L46 | assets/templates-fx.css (.S.L46) |
| T47 | L47 | Product Over Type | Interactive & Futuristic | Photo rises out of giant red type | assets/templates-fx.js → function L47 | assets/templates-fx.css (.S.L47) |
| T48 | L48 | Property Explorer | Interactive & Futuristic | Level picker · 360° tour buttons | assets/templates-fx.js → function L48 | assets/templates-fx.css (.S.L48) |
| T49 | L49 | Menu Book | Interactive & Futuristic | Open menu page · falling sprinkles | assets/templates-fx.js → function L49 | assets/templates-fx.css (.S.L49) |
| T50 | L50 | Golden Hour | Interactive & Futuristic | Italic serif name · sunset photo | assets/templates-fx.js → function L50 | assets/templates-fx.css (.S.L50) |
| T51 | L51 | View Picker | Interactive & Futuristic | Glass panel switches the view | assets/templates-fx.js → function L51 | assets/templates-fx.css (.S.L51) |

All templates draw the business initials as the logo and numbered markers (01, 02, …) instead of emoji. This is done once in assets/studio.js (proBiz), so a rebuilt site should do the same.
