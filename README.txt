JKJRMF WELLNESS RETREAT & SPA WEBSITE

FILES
- index.html: website structure and all page sections
- style.css: responsive design and colors
- script.js: mobile menu, reservation email form, date validation, and browser-saved review demo
- assets/jkjrmf-logo.webp: the supplied spa logo

HOW TO RUN
1. Extract the ZIP file.
2. Open the jkjrmf-spa-website folder.
3. Double-click index.html, or open the folder in VS Code and use Live Server.

CUSTOMIZE BEFORE PUBLISHING
1. MAP: In index.html, search for "google.com/maps?q=" and replace the query with the spa's exact street address. The current map searches the spa name in the Philippines because no exact address was provided.
2. RESERVATIONS: The form opens the visitor's email app and prepares an email to jkjrmf@gmail.com. This is a front-end demo; it does not store bookings or confirm appointments automatically. For real online booking, connect a backend/database or booking service.
3. PAYMENTS: GCash and Maya are shown as preferred payment methods only. No payment is collected by this static website. To accept online payments, register a merchant account and integrate a payment provider securely on a backend.
4. REVIEWS: Reviews are stored in the visitor's own browser using localStorage. They are not shared with other visitors. Connect a database and moderation system for public reviews.
5. SOCIAL AUTOMATION: The Facebook button links to the provided page. Automated replies, scheduled posts, and inbox automation require Meta-approved tools/API access and cannot be enabled by HTML/CSS/JS alone.
6. PHOTOS: The hero uses a remote Unsplash spa image and therefore needs an internet connection. Replace it with your own licensed spa photos when available.

The website uses only HTML, CSS, and vanilla JavaScript for the front end.

UPDATE: Every individual spa offer now has its own photo card. The map is centered on Tagbina, Surigao del Sur, Philippines. This is a town-level location; add the exact street address or map pin when available.
