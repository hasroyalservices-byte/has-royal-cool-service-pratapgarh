H A S ROYAL COOL SERVICE - Static Website (HTML / CSS / JS), Prayagraj (Allahabad)
=====================================================================================
OPEN: index.html double-click karein. Koi npm/server nahi chahiye. Notepad se kisi bhi page ko edit kar sakte hain.

19 PAGES
  Main     : index, about, services, booking, blog, contact, thank-you
  Services : ac-repair, ac-gas-charging, fridge-repair, washing-machine-repair, geyser-repair, deep-freezer,
             chest-freezer, microwave-repair, ro-water-purifier, kitchen-chimney, led-tv-repair, microwave-magnetron
  (har service ka apna alag HTML page - Notepad mein seedha khol kar edit karein)

LINKING
  - Header "Services" dropdown mein saare 12 service pages listed hain (mobile menu mein bhi).
  - Home / Services page ke har card, icon aur button par click karte hi usi service ka page khulta hai.
  - Footer "Our Services" mein bhi saare 12 pages.

FOLDERS
  css/style.css  - poori styling (brand colours sabse upar :root; neeche "v2 UPDATE" section mein naye rules)
  js/main.js     - menu, booking form (Web3Forms), Call Now conversion tracking
  images/        - har page ka alag folder, details: images/README-IMAGES.txt
  video/         - AC cooling video (Home + Booking page), posters JPG

IMAGES: har page ki image alag hai. images/<page-name>/<page-name>-hero.jpg jaisi file rakhte hi placeholder ki jagah
  aapki photo aa jati hai (4:3 fixed box, object-fit:cover, loading="lazy" decoding="async").

PHONE NUMBER: page par number dikhta nahi, sirf "Call Now" buttons hain. Number badalne ke liye Find & Replace karein:
  +918828634628   (tel: links, WhatsApp link)

LOCATION: sirf Prayagraj / Allahabad aur local areas (Civil Lines, Katra, Naini, Teliyarganj, Dhoomanganj, Chowk, Jhusi ...).

KEPT FROM ORIGINAL: Web3Forms key, Google tag AW-18336661507, call conversion label.
sitemap.xml / robots.txt mein domain https://has-royal-cool-service.netlify.app hai - apna asli domain daal kar replace karein.
PUBLISH: poora folder Netlify par drag-and-drop.

V3 DESIGN UPDATE
  css/style.css ke sabse neeche "v3 PREMIUM DESIGN LAYER" hai: brand colours (--blue, --sky, --orange, --amber) aur
  gradients (--grad, --grad-warm) wahin se badal sakte hain. Text highlight ke liye <b class="hi">text</b> use karein.
  Speed: system fonts, 1 CSS + 1 JS, lazy images, video preload="none", niche ke sections content-visibility:auto.
  (CSS jaan-boojh kar readable rakhi hai taaki Notepad mein edit ho sake; Netlify khud gzip kar deta hai.)

V4 UPDATE - AI ASSISTANT + GLOW BUTTONS
  AI Assistant "Riya"  : js/ai-assistant.js  (sabhi 20 pages par ek script tag). Photo: ai/ai-assistant-avatar.jpg + ai/ai-assistant.avif
                         (ai/ folder images/ folder se alag hai - images/ ko replace karne par AI photo safe rahegi)
                         Customer ko services samjhata hai, rate/time/warranty/area ke sawal ka jawab deta hai, phir naam + mobile + area leke
                         booking aapke email par bhejta hai (booking form wali hi Web3Forms key). Hindi/English toggle (EN / हिं).
                         Phone / email / key badalna ho to js/ai-assistant.js ke sabse upar CONFIG me.
  Glow buttons         : css/style.css ke sabse neeche "v4 GLOW + AI ASSISTANT LAYER". Call Now / Book Now / WhatsApp ke colours wahi,
                         bas glow + shine. Mobile bottom bar bhi usi layer me.
  Purana floating avatar (unsplash photo wala) hata kar uski jagah AI assistant laga hai.

V5 UPDATE
  1. AI Assistant (Riya): "AI" naam-patti ab photo ke upar nahi, photo ke neeche (css/style.css -> .has-ai-badge).
  2. ac-gas-charging.html: naya design (baaki service pages jaisa header/topbar/mobile menu/footer) + naye sections:
     stats strip, "Does your AC need gas" signs, Top-up vs Leak Repair comparison, R22/R32/R410A cards,
     Rs 100 OFF offer banner, extra FAQs. Styles: css/style.css ke neeche "gx-*" classes.
  3. Mobile bottom bar (Call Now | Book Now | WhatsApp): flat edge-to-edge, har button me 2 colour mix
     (Call = Orange+Red, Book = Blue+Green, WhatsApp = Green+Silver), upar golden-silver line, koi blinking nahi.
     Colour badalne ke liye css/style.css ke "v5 MOBILE ACTION BAR" block me .c / .b / .w gradient edit karein.

V6 UPDATE (shine + content)
  - Har service page par naya "overview" section: customer-friendly paragraphs, problems list, quick tip (class .ov).
  - Company naam me chamak (shimmer), logo ke charon taraf ghoomta ring + sitare (header aur footer dono me).
  - Gradient-border glossy cards, glowing headings, section background glow, footer par golden-silver line.
  - Booking page: form sticky + "How your booking works" card + rating card.
  - Mobile header me company naam ab do line me poora dikhta hai.
  Sab styling css/style.css ke neeche "v6 PREMIUM SHINE LAYER" me hai.

V7 UPDATE
  - Top menu (Home/About/Services/Booking/Blog/Contact): har item ka alag 2-colour mix + chamak; mobile menu me bhi rang.
  - Footer: glass cards, colourful glow, WhatsApp button, 4 trust badges, golden-silver line.
  - Contact page: cards barabar, form ka double border hata, Business Info table saaf, "How booking works" card.
  CSS: css/style.css ke neeche "v7" block.

V8: footer wapas classic dark look + chamakte dots + ghoomte star rings (css v8 block).

V9 UPDATE - AI ASSISTANT (sirf js/ai-assistant.js badla, baaki site same)
  - Chat shuru hote hi customer ko Hindi / English ka option (header me EN / हिं toggle bhi, chat history nahi mitti).
  - Fridge, Washing Machine, Microwave, AC par zyada sawal: type/model + problem kab se, phir convince karke booking ya "technician call kare".
  - Email (Web3Forms, wahi key): (1) number milte hi LEAD email, (2) booking poori hone par BOOKING email,
    (3) chat band/page chhodne/idle par POORI CHAT HISTORY email. Network fail ho to agli visit par dobara bhejta hai.
  - Beech beech me Hindi/English "Hello/हेलो, kya need hai" popup aur chat ke andar yaad dilana (max 3 baar).
  - Booking email ab BILKUL website ke booking form jaisi (same fields, multipart, same key 709e5240...); chat history alag email me turant.
