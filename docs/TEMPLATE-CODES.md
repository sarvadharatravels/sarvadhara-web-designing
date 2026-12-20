# Template codes

Every order email from the website requirement form starts with a **DESIGN CODE** such as `L40-P5-LV-bakery`.

| Part | Meaning |
|---|---|
| L40 | Template key: permanent, it never changes even if templates are re-ordered. It is the layout function in the table below |
| P5 | Colour set number (index into PAL in assets/data.js) |
| LV | Animation: ST static, SU subtle, LV lively |
| bakery | Business type id (photos are in assets/photos/biz/<id>-0 to -6) |

The email also has an **Open this exact design** link that reopens the same design on the Preview step of the Design Studio.

## How to build a customer website from a design code

1. Open the link in the email to see the exact design with the customer's business type and colours.
2. Find the template key in the table below. Its layout function and styles are in the files listed.
3. Copy that layout into a new standalone site, then replace the sample text, services and photos with the customer's answers from the same email.
4. Show the customer a preview before publishing.

## All templates

| No. | Key | Name | Group | Signature | Why choose it | Best for | Colour set | Layout code | Styles |
|---|---|---|---|---|---|---|---|---|---|
| T01 | L4 | Horizon Editorial | Static & fast | Magazine layout | Reads like a premium magazine, made for businesses with a story and good photos. | Builders, architects, interior designers | P1 | assets/studio.js → function L4 | assets/site.css (.S.L4) |
| T02 | L14 | Heritage | Static & fast | Indian motifs, arched photos | A traditional Indian feel that builds warmth and trust with families. | Heritage hotels, sweets, silk, temples | P14 | assets/templates-plus.js → function L14 | assets/templates-plus.css (.S.L14) |
| T03 | L15 | Split Showcase | Static & fast | Colour panel, numbered services | A bold colour block and clear numbered services that are easy to scan. | Schools, coaching, service companies | P3 | assets/templates-plus.js → function L15 | assets/templates-plus.css (.S.L15) |
| T04 | L18 | Minimal Mono | Static & fast | Quiet, typographic | Calm type and lots of space say "trusted and professional", and it loads instantly. | Lawyers, CAs, consultants, clinics | P10 | assets/templates-plus.js → function L18 | assets/templates-plus.css (.S.L18) |
| T05 | L19 | Shop Pro | Static & fast | Online shop with cart | Built to sell: categories, prices and add-to-cart right up front. | Shops, grocery, electronics, fashion | P2 | assets/templates-plus.js → function L19 | assets/templates-plus.css (.S.L19) |
| T06 | L1 | Luxe Cinematic | Animated | Full-screen photo, slow zoom | One great photo sells the experience, like a luxury brand. | Hotels, resorts, spas, salons | P0 | assets/studio.js → function L1 | assets/site.css (.S.L1) |
| T07 | L2 | Aurora Glass | Animated | Glass cards, glowing aurora | Feels tech-forward and premium, right for startups and agencies. | Software, digital marketing, startups | P4 | assets/studio.js → function L2 | assets/site.css (.S.L2) |
| T08 | L7 | Orbit Portal | Animated | Photo inside a glowing portal | Pulls the eye to one hero photo with motion around it. | Gyms, studios, events, tattoo | P15 | assets/templates-fx.js → function L7 | assets/templates-fx.css (.S.L7) |
| T09 | L13 | Bento Grid | Animated | Modern tile grid | Shows many things at once in tidy tiles, modern and friendly. | Agencies, co-working, coaching, stores | P13 | assets/templates-plus.js → function L13 | assets/templates-plus.css (.S.L13) |
| T10 | L17 | Playful Pop | Animated | Bright, bouncy stickers | Fun and cheerful, made for kids, cafés and sweet shops. | Preschools, cake shops, ice cream, cafés | P5 | assets/templates-plus.js → function L17 | assets/templates-plus.css (.S.L17) |
| T11 | L29 | Split-flap Board | Interactive & Futuristic | Airport-board headline | Instantly says travel and movement; services read like departures. | Travel agencies, logistics, couriers | P6 | assets/templates-fx.js → function L29 | assets/templates-fx.css (.S.L29) |
| T12 | L38 | Bold Poster | Interactive & Futuristic | Giant poster type | Loud, confident and unforgettable. | Gyms, sports, fashion, events | P20 | assets/templates-fx.js → function L38 | assets/templates-fx.css (.S.L38) |
| T13 | L40 | Portfolio | Interactive & Futuristic | Big serif name, journey timeline | Puts the person front and centre with their story. | Doctors, lawyers, consultants, freelancers | P5 | assets/templates-fx.js → function L40 | assets/templates-fx.css (.S.L40) |
| T14 | L45 | Step Story | Interactive & Futuristic | Numbered steps, a slow pour | Walks customers through your process, step by step. | Cafés, bakeries, any step-by-step service | P12 | assets/templates-fx.js → function L45 | assets/templates-fx.css (.S.L45) |
| T15 | L49 | Menu Book | Interactive & Futuristic | Open menu page, falling sprinkles | Your menu presented like a beautiful printed menu card. | Restaurants, ice cream, bakeries, caterers | P12 | assets/templates-fx.js → function L49 | assets/templates-fx.css (.S.L49) |
| T16 | L58 | Spice Plate | Interactive & Futuristic | Round photo plate, printed-menu list | Warm and homely, it serves your food on a plate and lists the menu like a real menu card. | Restaurants, mess, sweets, caterers, tiffin centres | P30 | assets/templates-fx.js → function L58 | assets/templates-fx.css (.S.L58) |
| T17 | L59 | Care Desk | Interactive & Futuristic | Booking card right in the first screen | Calm and trustworthy, and visitors can ask for an appointment without scrolling. | Clinics, dentists, labs, physiotherapy, consultants | P7 | assets/templates-fx.js → function L59 | assets/templates-fx.css (.S.L59) |
| T18 | L61 | Notebook Bold | Interactive & Futuristic | Graph paper, bold capitals, highlighter | Loud, clear and energetic, it tells students exactly where to start. | Coaching centres, tuition, driving schools, training | P29 | assets/templates-fx.js → function L61 | assets/templates-fx.css (.S.L61) |
| T19 | L20 | Glass Dock | Premium | Floating glass side menu | App-like navigation that feels modern on every screen. | Apps, agencies, modern stores | P26 | assets/templates-fx.js → function L20 | assets/templates-fx.css (.S.L20) |
| T20 | L21 | Exploded Layers | Premium | Layers spread apart in 3D | Shows how your product or project is put together, layer by layer. | Electronics, solar, architects | P2 | assets/templates-fx.js → function L21 | assets/templates-fx.css (.S.L21) |
| T21 | L22 | Agency Studio | Premium | Huge type, glass navbar, scroll reveals | Big confident type that says "creative studio". | Agencies, studios, consultancies | P11 | assets/templates-fx.js → function L22 | assets/templates-fx.css (.S.L22) |
| T22 | L23 | 3D Carousel | Premium | Ring of photos turning in 3D | Shows off many photos in one eye-catching spin. | Salons, boutiques, resorts | P16 | assets/templates-fx.js → function L23 | assets/templates-fx.css (.S.L23) |
| T23 | L24 | Photo Tunnel | Premium | Fly through a tunnel of your photos | Pulls visitors into your space before they visit. | Hotels, banquet halls, showrooms | P0 | assets/templates-fx.js → function L24 | assets/templates-fx.css (.S.L24) |
| T24 | L25 | Lava Blobs | Premium | Glossy lava blobs | Juicy, playful energy that makes food and drink brands pop. | Juice, desserts, soft drinks, snacks | P21 | assets/templates-fx.js → function L25 | assets/templates-fx.css (.S.L25) |
| T25 | L26 | Day & Night | Premium | Before / after sweep | Shows two sides of your business: day and night, or before and after. | Restaurants, resorts, renovation | P11 | assets/templates-fx.js → function L26 | assets/templates-fx.css (.S.L26) |
| T26 | L27 | Product Launch | Premium | Apple-style launch, big spec numbers | Launches a product like a tech keynote. | Electronics, mobiles, new product launches | P27 | assets/templates-fx.js → function L27 | assets/templates-fx.css (.S.L27) |
| T27 | L28 | Sci-fi HUD | Premium | Cinematic stage, stat dial, icon rail | A futuristic control-screen look for tech-forward brands. | Tech, automobiles, robotics, gaming | P28 | assets/templates-fx.js → function L28 | assets/templates-fx.css (.S.L28) |
| T28 | L30 | Spotlight | Premium | Torch beam reveals the photo | Builds mystery and luxury around premium products. | Jewellery, watches, perfume | P24 | assets/templates-fx.js → function L30 | assets/templates-fx.css (.S.L30) |
| T29 | L31 | Aurora Lines | Premium | Flowing line waves, aurora glow | Smooth flowing motion that feels calm and modern. | Software, fintech, online courses | P23 | assets/templates-fx.js → function L31 | assets/templates-fx.css (.S.L31) |
| T30 | L32 | Glass Shatter | Premium | Photo assembles from glass shards | A dramatic, premium entrance for high-value products. | Jewellery, opticals, bridal | P24 | assets/templates-fx.js → function L32 | assets/templates-fx.css (.S.L32) |
| T31 | L33 | Photo Trail | Premium | Trail of photos on a light page | Lets the work do the talking, like a gallery. | Photographers, wedding planners, artists | P12 | assets/templates-fx.js → function L33 | assets/templates-fx.css (.S.L33) |
| T32 | L34 | Cloth Flag | Premium | Hero photo waves like a flag | Proud and ceremonial, like flying your colours. | Schools, NGOs, sports clubs, institutions | P14 | assets/templates-fx.js → function L34 | assets/templates-fx.css (.S.L34) |
| T33 | L35 | Fluid Smoke | Premium | Swirling smoke, editorial headline | Moody, artistic motion for brands with style. | Salons, perfume, creative studios | P16 | assets/templates-fx.js → function L35 | assets/templates-fx.css (.S.L35) |
| T34 | L36 | Fill-up | Premium | Headline fills up like a glass | A playful pour effect made for drinks, dairy and tea. | Juice, tea, dairy, organic | P9 | assets/templates-fx.js → function L36 | assets/templates-fx.css (.S.L36) |
| T35 | L37 | Sunset Scroll | Premium | Sky turns from day to sunset | Captures the golden-hour feeling guests travel for. | Beach resorts, homestays, farm stays | P25 | assets/templates-fx.js → function L37 | assets/templates-fx.css (.S.L37) |
| T36 | L39 | Lamp Glow | Premium | Lamp beam lights the headline | A calm, premium tech feel that puts your message centre stage. | Software, startups, study abroad | P22 | assets/templates-fx.js → function L39 | assets/templates-fx.css (.S.L39) |
| T37 | L41 | Product Dial | Premium | Product stage with a ring of choices | Customers flip through options like in a showroom. | Bikes, cars, electronics, furniture | P10 | assets/templates-fx.js → function L41 | assets/templates-fx.css (.S.L41) |
| T38 | L42 | Product Spin | Premium | Giant word behind a spinning showcase | Spins your star product into the spotlight. | Sports, cakes, cosmetics, one star product | P21 | assets/templates-fx.js → function L42 | assets/templates-fx.css (.S.L42) |
| T39 | L43 | Cinematic Film | Premium | Letterbox film, slow camera moves | Makes your business feel like a film trailer. | Watches, car showrooms, luxury stays | P24 | assets/templates-fx.js → function L43 | assets/templates-fx.css (.S.L43) |
| T40 | L44 | Build-up | Premium | Photo rises floor by floor | Shows construction progress and builds buyer trust. | Builders, construction, contractors | P13 | assets/templates-fx.js → function L44 | assets/templates-fx.css (.S.L44) |
| T41 | L46 | Sky Flight | Premium | Sunset clouds, a plane flies by | Instantly sparks the wish to travel. | Travel agencies, tour operators, airlines | P25 | assets/templates-fx.js → function L46 | assets/templates-fx.css (.S.L46) |
| T42 | L47 | Product Over Type | Premium | Product rises out of giant red type | A bold, poster-like look that makes one product the hero. | Spices, snacks, packaged products | P20 | assets/templates-fx.js → function L47 | assets/templates-fx.css (.S.L47) |
| T43 | L48 | Property Explorer | Premium | Pick a floor, see what is available | Buyers explore floors and units, with a 360° tour button. | Apartments, villas, plots, hostels | P0 | assets/templates-fx.js → function L48 | assets/templates-fx.css (.S.L48) |
| T44 | L50 | Golden Hour | Premium | Big italic name over a sunset photo | A luxury property-brochure feel built around one big name. | Luxury apartments, villas, resorts | P25 | assets/templates-fx.js → function L50 | assets/templates-fx.css (.S.L50) |
| T45 | L51 | View Picker | Premium | Choose-your-view glass panel | Visitors switch between views of your place in one tap. | Towers, resorts, farm stays | P26 | assets/templates-fx.js → function L51 | assets/templates-fx.css (.S.L51) |
| T46 | L52 | Sky Tower | Premium | Interactive 3D tower, tap a floor | Visitors turn your services into floors of a 3D tower and tap one to step inside. | Builders, apartments, hotels, malls, IT parks | P4 | assets/templates-fx.js → function L52 | assets/templates-fx.css (.S.L52) |
| T47 | L53 | Scroll Story | Premium | Full-screen scenes change as you scroll | Tells your story scene by scene as visitors scroll, like a brand film. | Juice shops, restaurants, product brands, resorts | P9 | assets/templates-fx.js → function L53 | assets/templates-fx.css (.S.L53) |
| T48 | L54 | Fluid Light | Premium | Glowing mist follows the cursor | A calm, magical first look that reacts to every move of the visitor. | Resorts, hill stays, spas, camping | P23 | assets/templates-fx.js → function L54 (cursor mist: assets/templates-live.js) | assets/templates-fx.css (.S.L54) |
| T49 | L55 | Scroll Carousel | Premium | Photo wall turns as you scroll | Shows a whole portfolio in one smooth, scroll-driven spin. | Architects, interior designers, showrooms, photographers | P0 | assets/templates-fx.js → function L55 | assets/templates-fx.css (.S.L55) |
| T50 | L56 | Text Scramble | Premium | Letters shuffle, then settle | A sharp digital entrance that makes your words feel alive. | Agencies, software, gaming, coaching | P28 | assets/templates-fx.js → function L56 (scramble: assets/templates-live.js) | assets/templates-fx.css (.S.L56) |
| T51 | L57 | Mask Reveal | Premium | Photos open up as you scroll | Each photo is revealed like a curtain lifting, clean and premium. | Builders, architects, interior designers, real estate | P10 | assets/templates-fx.js → function L57 | assets/templates-fx.css (.S.L57) |
| T52 | L60 | Arch Studio | Premium | Giant serif headline, arch photos | Reads like a fashion magazine, so your collection looks premium. | Boutiques, sarees, bridal, jewellery, salons | P17 | assets/templates-fx.js → function L60 | assets/templates-fx.css (.S.L60) |
| T53 | L62 | Living Window | Premium | Look into the room: layers move as you move | The photo feels three-dimensional, as if visitors are already standing inside. | Hotels, resorts, banquet halls, real estate, spas | P24 | assets/templates-fx.js → function L62 | assets/templates-fx.css (.S.L62); motion in assets/templates-live.js |

Groups: Premium (3D depth, cinematic and reel-style effects, from the reels and posts shared), Animated, Interactive & Futuristic, Static & fast. T numbers follow the studio order and can change when templates are added; the L key never changes, so design codes always use the L key.

Every template opens in its own colour set (P number above) until the customer picks colours on the Style step. All templates draw the business initials as the logo and numbered markers instead of emoji (assets/studio.js, proBiz).

## Colour sets (P numbers)

P0 Royal Gold · P1 Emerald · P2 Ocean Blue · P3 Ruby · P4 Neon Violet · P5 Sunset Orange · P6 Saffron · P7 Teal Care · P8 Rose Blush · P9 Forest Green · P10 Charcoal Mono · P11 Lavender · P12 Chocolate · P13 Sky Blue · P14 Temple Maroon · P15 Electric Cyan

Taken from the reels and posts shared for the templates: P16 Plum Noir · P17 Bloom Blush · P18 Ayurveda Leaf · P19 Olive Sand · P20 Racing Red · P21 Lava Pop · P22 Lamp Cyan · P23 Aurora Mint · P24 Gold Spotlight · P25 Sunset Sky · P26 Frost Glass · P27 Keynote Blue · P28 Neon Lime · P29 Graph Blue · P30 Terracotta

The hex values for every set are in PAL in assets/data.js. Old design codes keep working, because the first 16 numbers did not change.
