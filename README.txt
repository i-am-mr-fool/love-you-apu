NS CINEMATIC SMOOTH SCROLL UPDATE

Files:
- smooth-scroll.css: add its contents to the bottom of your existing styles.css,
  OR rename it styles.css only if you intend to replace your existing stylesheet
  (normally, do NOT replace your existing stylesheet).
- smooth-scroll.js: add its contents to the bottom of your existing script.js,
  OR include it as a separate script after your existing script.js.

If using separate files, add these lines to each HTML page:
<link rel="stylesheet" href="smooth-scroll.css">
<script src="smooth-scroll.js" defer></script>

Place the stylesheet link in <head>, and the script tag before </body> or with defer.
Do not delete your existing website CSS or JavaScript.
Commit the changed/new files to GitHub to trigger GitHub Pages deployment.
