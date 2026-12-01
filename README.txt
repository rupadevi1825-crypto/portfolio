RUPA DEVI — VIDEO EDITOR PORTFOLIO
=================================

HOW TO RUN
1. Extract this folder.
2. Open the folder in VS Code.
3. Open index.html in a browser, or use the VS Code Live Server extension.
4. Internet is needed for the Google Fonts; the site otherwise works locally.

ADD YOUR VIDEOS (MY WORK section)
Folders:
  assets/videos/       <- your MP4 files
  assets/thumbnails/   <- optional thumbnail images (JPG or PNG)

1. Copy your MP4 files into assets/videos/ (examples: my-video-1.mp4, my-video-2.mp4).
2. Open script.js. At the very top is the "videos" list.
3. For each video, edit: file, title, description and thumbnail.
   - To add a video: copy one block, paste it below the last one, add a comma between blocks.
   - To remove a video: delete its block.
4. Save and refresh (Live Server reloads automatically).

No thumbnail? Leave thumbnail: "" and the card shows the first frame of the video.
If the video file is not added yet, the card shows a gold placeholder instead of a broken image.
Only add videos you edited yourself, and describe them accurately.

CONTACT
Email is set to rupadevi.18225@gmail.com (search index.html for 'mailto:' to change it).

INSTAGRAM LINKS
Already configured:
https://www.instagram.com/18.creationsx/
https://www.instagram.com/meeekosam_/


PUBLISHING THE SITE (Netlify / Vercel / GitHub Pages)
Upload EVERYTHING in this folder, not just the three code files:
  index.html, style.css, script.js  AND the whole "assets" folder (videos + thumbnails).
Netlify Drop (easiest): go to app.netlify.com/drop and drag the unzipped folder
(or the zip itself) onto the page. The folder must have index.html at the top level.
If thumbnails show gold placeholders and videos do not play, the "assets" folder
was not uploaded.
