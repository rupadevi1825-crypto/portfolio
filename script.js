// Rupa Devi Portfolio interactions

/* =====================================================================
   MY WORK — YOUR VIDEO LIST  (this is the only part you need to edit)
   ---------------------------------------------------------------------
   1. Put your MP4 files in:        assets/videos/
   2. (Optional) put thumbnails in: assets/thumbnails/   (JPG or PNG)
   3. Add, remove or edit one block per video below.

   file        -> exact MP4 file name inside assets/videos/
   title       -> the title shown under the video
   description -> a short description shown under the title
   thumbnail   -> image file name inside assets/thumbnails/
                  Leave it as "" if you have no thumbnail: the card then
                  shows the first frame of the video, or a clean gold
                  placeholder if the video file is not added yet.
   ===================================================================== */
const videos = [
  {
    file: "pk.mp4",                    // <- video file name inside assets/videos/
    title: "PK Typography Edit",       // <- title shown under the video
    description: "Bold kinetic typography with beat-timed cuts and red-and-gold colour.", // <- short description
    thumbnail: "pk.jpg"                // <- thumbnail file name inside assets/thumbnails/, or ""
  },
  {
    file: "hi_nanna.mp4",
    title: "Hi Nanna Love Story Edit",
    description: "Soft, emotional cuts with title cards and a collage opening.",
    thumbnail: "hi_nanna.jpg"
  },
  {
    file: "master.mp4",
    title: "Master Montage Edit",
    description: "Layered montage with text overlays and music-synced transitions.",
    thumbnail: "master.jpg"
  },
  {
    file: "animal.mp4",
    title: "Animal Vertical Reel",
    description: "Vertical reel with kinetic text and fast, rhythmic cuts.",
    thumbnail: "animal.jpg"
  },
  {
    file: "salaar.mp4",
    title: "Salaar Cinematic Edit",
    description: "Dark, cinematic colour with slow builds and sound-driven impact.",
    thumbnail: "salaar.jpg"
  }
  // To add another video, copy a block above, add a comma after the previous
  // block's closing brace, and paste it here.
];

/* =====================================================================
   CLIENT WORKS — YOUR REEL LIST  (edit this the same way as the list above)
   Videos go in assets/videos/, thumbnails in assets/thumbnails/.
   Reels are shown in a tall 4:5 frame; the thumbnail fits the whole video inside it, and the full reel plays when tapped.
   ===================================================================== */
const clientVideos = [
  {
    file: "saree_promo.mp4",           // <- video file name inside assets/videos/
    title: "Saree Store Promo",         // <- title shown under the reel
    description: "Product showcase with on-screen text and detail call-outs.", // <- short description
    thumbnail: "saree_promo.jpg"        // <- thumbnail file name inside assets/thumbnails/, or ""
  },
  {
    file: "go_karting.mp4",
    title: "Go Karting Reel",
    description: "Fast cuts and bold title text.",
    thumbnail: "go_karting.jpg"
  },
  {
    file: "ishu_frnd.mp4",
    title: "Portrait Photo Reel",
    description: "Framed stills with Telugu text and smooth transitions.",
    thumbnail: "ishu_frnd.jpg"
  },
  {
    file: "ishu.mp4",
    title: "Photo Collage Reel",
    description: "Soft collage layouts with sparkle overlays.",
    thumbnail: "ishu.jpg"
  },
  {
    file: "mom_da.mp4",
    title: "Anniversary Photo Reel",
    description: "Family photos with Telugu lyric captions.",
    thumbnail: "mom_da.jpg"
  }
];

// Folders (change only if you rename the folders)
const VIDEO_FOLDER = "assets/videos/";
const THUMBNAIL_FOLDER = "assets/thumbnails/";
// ===================== end of the part you edit =====================

// ---- Build the video gallery from the list above ----
const videoGrid = document.getElementById("videoGrid");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function buildCard(video, index, total, extraClass) {
  const pad = n => String(n).padStart(2, "0");
  const card = el("article", "video-card reveal" + (extraClass ? " " + extraClass : ""));

  const thumb = el("div", "video-thumb");

  // Fallback design: always sits underneath, so a missing image or video never looks broken.
  const fallback = el("div", "thumb-fallback");
  fallback.setAttribute("aria-hidden", "true");
  fallback.append(el("span", "", `VIDEO ${pad(index + 1)}`), el("b", "", video.title));
  thumb.append(fallback);

  // Preview: use the thumbnail image if provided, otherwise the first frame of the video.
  function addVideoPreview() {
    const preview = document.createElement("video");
    preview.muted = true;
    preview.preload = "metadata";
    preview.playsInline = true;
    preview.setAttribute("aria-hidden", "true");
    preview.addEventListener("error", () => preview.remove());
    preview.src = `${VIDEO_FOLDER}${video.file}#t=0.5`;
    thumb.insertBefore(preview, fallback.nextSibling);
  }
  if (video.thumbnail) {
    const img = document.createElement("img");
    img.alt = "";
    img.loading = "lazy";
    img.addEventListener("error", () => { img.remove(); addVideoPreview(); });
    img.src = `${THUMBNAIL_FOLDER}${video.thumbnail}`;
    thumb.insertBefore(img, fallback.nextSibling);
  } else {
    addVideoPreview();
  }

  const play = el("button", "play-button", "▶");
  play.type = "button";
  play.setAttribute("aria-label", `Play ${video.title}`);
  thumb.append(play);

  const info = el("div", "video-info");
  const text = el("div");
  text.append(el("h3", "", video.title), el("p", "", video.description));
  info.append(text, el("span", "", `${pad(index + 1)} / ${pad(total)}`));

  const open = () => openVideo(video);
  thumb.addEventListener("click", open);
  play.addEventListener("click", event => { event.stopPropagation(); open(); });

  card.append(thumb, info);
  return card;
}

if (videos.length === 0) {
  videoGrid.append(el("p", "video-empty", "Videos coming soon."));
} else {
  videos.forEach((video, i) => videoGrid.append(buildCard(video, i, videos.length)));
}

// ---- Client Works reels ----
const clientGrid = document.getElementById("clientGrid");
if (clientVideos.length === 0) {
  clientGrid.append(el("p", "video-empty", "Client reels coming soon."));
} else {
  clientVideos.forEach((video, i) => clientGrid.append(buildCard(video, i, clientVideos.length, "reel-card")));
}

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

// Reveal sections as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

// Video preview modal (plays the selected video with controls).
const modal = document.querySelector(".video-modal");
const modalVideo = document.querySelector(".modal-video");
const modalTitle = document.querySelector(".modal-title");
const modalHelp = document.querySelector(".modal-help");
const closeButton = document.querySelector(".modal-close");

modalVideo.addEventListener("error", () => {
  if (modalVideo.getAttribute("src")) {
    modalVideo.hidden = true;
    modalHelp.hidden = false;
  }
});

function openVideo(video) {
  modalTitle.textContent = video.title || "Video";
  modalHelp.hidden = true;
  modalVideo.hidden = false;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modalVideo.src = `${VIDEO_FOLDER}${video.file}`;
  modalVideo.load();
  const playAttempt = modalVideo.play();
  if (playAttempt && typeof playAttempt.catch === "function") {
    playAttempt.catch(() => { /* Browser may wait for the user to press Play. */ });
  }
  closeButton.focus();
}

function closeModal() {
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  modalHelp.hidden = true;
  modalVideo.hidden = false;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

closeButton.addEventListener("click", closeModal);
modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

// Subtle pointer glow on devices with a fine pointer.
const glow = document.querySelector(".cursor-glow");
if (window.matchMedia("(pointer:fine)").matches) {
  window.addEventListener("pointermove", event => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  });
}
