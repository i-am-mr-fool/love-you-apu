NS Animated Skill Bar
=====================

Files
-----
- skill-bar.html: HTML snippet to place where the bar should appear.
- skill-bar.css: CSS animation styles.

Install
-------
1. Open your GitHub repository.
2. Open the HTML page where you want the bar (for example, info.html).
3. Paste the contents of skill-bar.html inside the page's <body>, where the bar should appear.
4. Open styles.css and paste the contents of skill-bar.css at the bottom.
5. Commit the changes to GitHub.

Customize
---------
Change the label and percentage in skill-bar.html.
For example:
  <span>Video Editing</span>
  <span>90%</span>
  <div class="skill-fill" style="--progress: 90%;"></div>

Use the same percentage in the text and --progress value.
Duplicate the entire <div class="skill">...</div> block to add more bars.

Note
----
This is a drop-in code snippet, not a replacement for your full website files.
It does not overwrite your existing pages, branding, photos, or JavaScript.
