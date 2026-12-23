MADI & CO. SINGLE-PAGE WEBSITE
Vercel deployment test
FILES
- index.html: all one-page sections and page metadata
- css/style.css: responsive layout and visual styles
- js/script.js: navigation, active section, gallery lightbox, product preselection and email enquiry
- images/: reserved for your approved local company photographs

IMPORTANT IMAGE NOTE
The preview uses externally hosted illustrative industrial photographs in the HTML. These are NOT confirmed Madi & Co. photographs and may be subject to third-party terms/licensing. Replace them with images you own or have permission to use before production. Search index source references used during preparation:
- Welded pipe image: https://www.krestonsteel.com/assets/img/welded-pipes-main-pro.jpg
- Coil/sheet image: https://www.komacut.com/media/pyndj1pe/stainless-steel-materials.jpg
- Coil/plate image: https://acemetalinterio.in/img/products/19.jpg
- Pipe mill image: https://www.madhavkrggroup.com/images/pipe/p-11.jpg
- Pipe image: https://sandc.pl/foty_komplet/6_rury_nierdzewne/rura-nierdzewna-stalowa.jpg
- ERW mill image: https://image.made-in-china.com/2f0j00scPhoZjllipC/ERW-Steel-Tube-Mill-Line-Steel-Pipe-Production-Equipment.webp

For local image hosting, save approved images in images/home, images/products, images/about and images/gallery, then replace each external src/data-full URL in index.html with the relative local path (for example images/products/stainless-steel-welded-pipes.jpg).

ENQUIRY FORM
The contact form posts to FormSubmit at https://formsubmit.co/info@madiandcogt.com. Before launch, complete the service's recipient-email verification/activation process for info@madiandcogt.com and test a real enquiry. FormSubmit is an external service; its availability and privacy terms apply. If you prefer another provider, replace the form action with that provider's endpoint and follow its setup instructions. No separate PHP/Node backend is included.

RUN LOCALLY
Open index.html in a browser. For a local server, open a terminal in this folder and run:
  python -m http.server 8000
Then visit http://localhost:8000

CATALOGUE AND PHOTOS
js/products.js holds all 28 products from the old website. Subcategories were added for
filtering; the old data had categories only.

The product photo files were NOT in the saved page. The site expects these 7 files in the
images folder, with exactly these names (from the old site's public_html/images):
  ss_pipes_isolated.jpg, _DSC0200.jpg, _DSC0342.jpg, _DSC0354.jpg, _DSC0359.jpg,
  _DSC0382.jpg, _DSC0394.jpg
Until then the cards show "Photo unavailable". Several products share a photo, as on the
old site.

HOSTINGER DEPLOYMENT
1. In hPanel open Websites -> Manage -> File Manager.
2. Right-click public_html, choose Compress, and download the ZIP. Keep this backup.
   If the old site uses a database or a site builder, back that up too (hPanel -> Backups).
3. Upload the CONTENTS of the madi-and-co folder into public_html (or a test subfolder
   such as public_html/preview while products are incomplete).
4. Check that index.html sits beside the css, js and images folders.
5. Open the site, hard-refresh (Ctrl+F5), and check SSL is enabled.

BEFORE GO-LIVE CHECKLIST
- Replace illustrative stock imagery with approved, licensed company photographs.
- Confirm the live company claims and operating figures (9,477+ MT, 4+ tube mill lines, 36 bar) remain current.
- Verify certificates, standards and certificate scope before using accreditation logos or claims.
- Confirm phone numbers, addresses, map pins and enquiry email.
- Test the FormSubmit enquiry form and complete recipient-email activation.
- If you need enquiries to be captured even when a visitor has no email app configured, connect a hosted form endpoint.

CONTENT BASIS
Company descriptions, listed product categories, contact details, locations, quality equipment and metrics were taken from the current public Madi & Co. website search result. Industry groupings are limited to the broad application areas described there. No product grades, dimensions or additional capacity claims have been added.
