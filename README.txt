NS Continuous Moving Bar
=========================

This version moves a neon-green bar segment continuously from LEFT to RIGHT,
then loops again. The pace is moderate (2.6 seconds per pass).

Install
-------
1. Extract this ZIP.
2. Add the HTML from skill-bar.html to the page where the bar should appear.
3. Paste the CSS from skill-bar.css at the VERY BOTTOM of your existing styles.css.
4. Save and commit the changes to GitHub.

Important
---------
If you already added the previous animated skill bar, remove its old HTML block
and old skill-bar CSS first. Do not keep both versions, or the styles may conflict.

Adjust speed
------------
In skill-bar.css, find:
  animation: nsBarTravel 2.6s ease-in-out infinite;

- 2.0s = faster
- 2.6s = moderate (recommended)
- 3.2s = slower

The moving segment size is controlled by:
  width: 34%;
