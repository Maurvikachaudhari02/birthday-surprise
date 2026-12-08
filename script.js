document.addEventListener("DOMContentLoaded", () => {
  /*
    QUICK PERSONALISATION:
    1) Change BIRTHDAY_DATE below to her birthday: YYYY-MM-DD
    2) Edit the 8 messages in DAILY_NOTES.
    3) Check SLIDESHOW_ITEMS and SONG_FILE below.
  */
const BIRTHDAY_DATE = "2026-12-10";
  const DAILY_NOTES = [
    { title: "A little reminder ♡", message: "I couldn't wait until your birthday to remind you how special you are. I'm so lucky to have you in my life. This is just the beginning of your little birthday surprises!" },
    { title: "One of my favourite people", message: "Some people make life brighter just by being in it.Bhaii mere liye tu vaise haii .. Thank you for being you,thankyou mere sath rehne keliye .. i just hope hum aise he pagal hoo sath me ...hamare bacche bhi dekhke bolenge ye dono abtak bade nhi  hue ... tere jiju aur mere jiju bolenge kinn pagalo ke pyaar me paaddh gaye hai humm hehe  always." },
    { title: "A memory I keep close", message: "Remember all those little moments that turned into our favourite memories? apni dmart wali icecream, break me pura time snaps lena ..  I hope we make a million more. The simplest moments with you become the best stories.", video: "assets/videos/memory-note.mp4" },
    { title: "Things I adore about you", message: "Your laugh, your heart, your madness, your way of making ordinary days memorable... I hope you never stop being exactly who you are...teri vajse se mene apne apni dil ki baate batana chalu ki bcoz u made me realise ki agr sunne wala ho toh hum usse kuch bhi share kr sakte hai ... the first person i hugged .. kissed ..ahhh u changed me alot .. but abhi tere bina ye sub miss krti huu .. " },
    { title: "A tiny promise", message: "More random plans, more laughing until our stomachs hurt, more pictures, more secrets and more memories. We have so much life left to make fun... aur chal teri khushi keliye ye bhi bol deti huu next year ek jiju bhii .." },
    { title: "If you ever forget...", message: "On your good days and your not-so-good days, I hope you remember that you are loved, appreciated and never alone. I'm always cheering for you." },
    { title: "Two sleeps left! ♡", message: "Just two more days until twenty! No matter how far apart we are right now, you're always my first call, my safe place, and my favourite person to laugh with." },
    { title: "Almost your day!", message: "ONE MORE SLEEP! I hope this next chapter brings you the kind of happiness that stays, opportunities that excite you and memories you'll treasure forever... i hope next year tak apne beech ka physical distace kum hojaye and  hum sath me masti kr paye .. .. ummm hmmm kall bdayy haii chinguu kaaa hmm hmm .. no more a teenager .. hehehehahahah" },
    {
      title: "Happiest 20th birthday!",
      message: "HAPPIEST 20TH BIRTHDAY, meriii chinguuu ..! ♡ May this decade be full of beautiful surprises, big wins, genuine happiness and everything your heart has been wishing for. I love you so so so so much!.. and i am sorry agr me tuzse milne na aapau toh ..teri iss laachar bebas cute hushar smart bombil ko maaf krde ,.. aur aur bahut enjoyy krr me vaise vc karungii heheh .. muzhe bhi hakk hai tuzhe bday outfit me dekhne ka .. akele buss jiju he kyu maje lee .. yaad rakh unse pehle me thi vo badme aye .. heheh",
      video: "assets/videos/birthday-note.mp4"
    }}
  ];

  const dateAtMidnight = (value) => {
    const [y, m, d] = value.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  const birthday = dateAtMidnight(BIRTHDAY_DATE);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.ceil((birthday - today) / 86400000);
  const daysNumber = document.getElementById("daysNumber");
  const countLabel = document.getElementById("countLabel");
  const dateNote = document.getElementById("dateNote");

  if (daysNumber && countLabel && dateNote) {
    if (diff > 0) {
      daysNumber.textContent = String(diff).padStart(2, "0");
      countLabel.textContent = diff === 1 ? "DAY TO GO" : "DAYS TO GO";
      dateNote.textContent = "A little closer to your special day, every day ♡";
    } else {
      daysNumber.textContent = "20";
      countLabel.textContent = "YEARS OF YOU";
      dateNote.textContent = "Today is all about celebrating YOU. Happiest birthday! ♡";
    }
  }

  const grid = document.getElementById("daysGrid");
  const totalNotes = DAILY_NOTES.length; // 9 cards total
  const unlockCount = diff > 0 ? Math.min(totalNotes - 1, Math.max(0, totalNotes - diff)) : totalNotes;

  if (grid) {
    DAILY_NOTES.forEach((note, index) => {
      const day = index + 1;
      const isBirthdayCard = day === totalNotes;
      const daysLeft = totalNotes - day; // 8, 7, 6, 5, 4, 3, 2, 1, 0
      const unlockCount = 9;
      //const unlocked = day <= unlockCount;
      const button = document.createElement("button");
      button.className = "day-card" + (unlocked ? " unlocked" : "") + (day === unlockCount ? " today" : "");
      button.disabled = !unlocked;

      const cardNumber = isBirthdayCard ? "♡" : String(daysLeft).padStart(2, "0");
      const cardLabel = isBirthdayCard ? "THE BIG DAY" : (daysLeft === 1 ? "DAY TO GO" : "DAYS TO GO");

      button.innerHTML = `<span class="day-number">${cardNumber}</span>
        <span class="day-name">${cardLabel}</span>
        <span class="day-status">${unlocked ? "♡ Open again" : "🔒 Coming soon"}</span>`;
      button.addEventListener("click", () => openNote(note, isBirthdayCard, daysLeft));
      grid.appendChild(button);
    });
  }

  const backdrop = document.getElementById("modalBackdrop");
  const modalVideo = document.getElementById("modalVideo");

  function openNote(note, isBirthdayCard, daysLeft) {
    if (!backdrop) return;
    const eyebrowText =
      isBirthdayCard === "♡"
        ? "A LITTLE NOTE FOR YOU ♡"
        : isBirthdayCard
        ? "THE BIG DAY IS HERE ♡"
        : `${daysLeft} ${daysLeft === 1 ? "DAY" : "DAYS"} TO GO • A LITTLE NOTE FOR YOU`;

    document.getElementById("modalEyebrow").textContent = eyebrowText;
    document.getElementById("modalTitle").textContent = note.title;
    document.getElementById("modalMessage").textContent = note.message;

    if (modalVideo) {
      if (note.video) {
        modalVideo.src = note.video;
        modalVideo.hidden = false;
        modalVideo.load();
      } else {
        modalVideo.pause();
        modalVideo.hidden = true;
        modalVideo.removeAttribute("src");
      }
    }

    backdrop.classList.add("show");
    backdrop.setAttribute("aria-hidden", "false");
  }

  function closeNote() {
    if (!backdrop) return;
    if (modalVideo) {
      modalVideo.pause();
      modalVideo.hidden = true;
      modalVideo.removeAttribute("src");
    }
    backdrop.classList.remove("show");
    backdrop.setAttribute("aria-hidden", "true");
  }

  const closeModalBtn = document.getElementById("closeModal");
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeNote);
  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeNote();
    });
  }

  const letterButton = document.getElementById("letterButton");
  if (letterButton) {
    letterButton.addEventListener("click", () => {
      openNote({
        title: "A little note from me ♡",
        message: "bhaii snehall i miss uu .. kashh hum sath hote .. me bata nhi sakti muzhe teri kitni yaad ati haii .. aisa lgta hai buss aajau milne tu muzhe jitna samjti hai utna koi nhi samjta .. . i love u yarr .. hum dono hamesha aise he pgl jaise rahenge thekee .. milke sath me dance karenge .. khubb kahyenge .. ghumi ghumi karenge ... tuzhe scooty pe mast ghumane le jaungi mee hehehe license nhi but kya farak padta haii .. .. I "
      }, "♡");
    });
  }

  // YOUR COMBINED 2:36 BACKGROUND SONG
  const SONG_FILE = "assets/music/song.mpeg";

  // MIXED PHOTOS & VIDEOS SLIDESHOW ORDER
  const SLIDESHOW_ITEMS = [
    { type: "photo", src: "assets/photos/1.jpeg", caption: "A little memory ♡" },
    { type: "photo", src: "assets/photos/2.jpeg", caption: "One of my favourites ♡" },
    { type: "photo", src: "assets/photos/3.jpeg", caption: "Us being us ♡" },
    { type: "photo", src: "assets/photos/4.jpeg", caption: "A moment to remember ♡" },

    { type: "photo", src: "assets/photos/5.jpeg", caption: "My favourite person ♡" },
    { type: "photo", src: "assets/photos/6.jpeg", caption: "Another beautiful memory ♡" },
    { type: "photo", src: "assets/photos/7.jpeg", caption: "Our kind of madness ♡" },
    { type: "photo", src: "assets/photos/8.jpeg", caption: "Forever a favourite ♡" },

    { type: "photo", src: "assets/photos/9.jpeg", caption: "Good times with you ♡" },
    { type: "photo", src: "assets/photos/10.jpeg", caption: "Just us ♡" },
    { type: "video", src: "assets/videos/24.mp4", caption: "Always laughing with you ♡" },

    { type: "photo", src: "assets/photos/11.jpeg", caption: "A memory worth keeping ♡" },
    { type: "photo", src: "assets/photos/13.jpeg", caption: "One for the memories ♡" },
    { type: "photo", src: "assets/photos/12.jpeg", caption: "My partner in crime ♡" },

    { type: "video", src: "assets/videos/25.mp4", caption: "Favourite kind of chaos ♡" },
    { type: "video", src: "assets/videos/23.mp4", caption: "One of our best moments ♡" },
    { type: "video", src: "assets/videos/24.mp4", caption: "Always laughing with you ♡" },

    { type: "photo", src: "assets/photos/14.jpeg", caption: "Always fun with you ♡" },
    { type: "photo", src: "assets/photos/15.jpeg", caption: "A special little moment ♡" },
    { type: "photo", src: "assets/photos/16.jpeg", caption: "Our little world ♡" },
    { type: "photo", src: "assets/photos/17.jpeg", caption: "Can't forget this one ♡" },
    { type: "video", src: "assets/videos/29.mp4", caption: "Making memories together ♡" },

    { type: "photo", src: "assets/photos/18.jpeg", caption: "More memories to make ♡" },
    { type: "photo", src: "assets/photos/19.jpeg", caption: "A favourite day ♡" },
    { type: "photo", src: "assets/photos/20.jpeg", caption: "Lucky to have you ♡" },
    { type: "photo", src: "assets/photos/21.jpeg", caption: "Through everything ♡" },
    { type: "photo", src: "assets/photos/22.jpeg", caption: "To many more memories ♡" },
    { type: "video", src: "assets/videos/27.mp4", caption: "Happiest birthday to my person ♡" }
  ];

  // ===== CINEMATIC FRIENDSHIP SLIDESHOW (SYNCED + PRELOADED) =====
  const photoLightbox = document.getElementById("photoLightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxVideo = document.getElementById("lightboxVideo");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const slideshowAudio = document.getElementById("slideshowAudio");
  const slideshowPause = document.getElementById("slideshowPause");
  const startMemoriesButton = document.getElementById("startMemories");
  const closeButton = document.getElementById("lightboxClose");

  let currentMemoryIndex = 0;
  let slideshowTimer = null;
  let fadeInterval = null;
  let slideshowIsPlaying = false;
  let activeLoadToken = 0;
  const preloadedCache = new Set();
  const SLIDE_DURATION = 5000;

  function stopSlideshowTimer() {
    clearTimeout(slideshowTimer);
    slideshowTimer = null;
  }

  function preloadUpcoming(startIndex) {
    for (let offset = 0; offset <= 3; offset++) {
      const idx = startIndex + offset;
      if (idx >= SLIDESHOW_ITEMS.length) break;
      const item = SLIDESHOW_ITEMS[idx];
      if (!item || preloadedCache.has(item.src)) continue;

      preloadedCache.add(item.src);
      if (item.type === "photo") {
        const img = new Image();
        img.src = item.src;
      } else if (item.type === "video") {
        fetch(item.src).catch(() => {});
      }
    }
  }

  function startMusic() {
    if (!slideshowAudio || !SONG_FILE) return;
    clearInterval(fadeInterval);
    slideshowAudio.volume = 0.85;
    slideshowAudio.src = SONG_FILE;
    slideshowAudio.currentTime = 0;
    slideshowAudio.play().catch(() => {});
  }

  function stopMusicWithFade() {
    if (!slideshowAudio) return;
    clearInterval(fadeInterval);

    if (slideshowAudio.paused) {
      slideshowAudio.currentTime = 0;
      return;
    }

    fadeInterval = setInterval(() => {
      if (slideshowAudio.volume > 0.08) {
        slideshowAudio.volume = Math.max(0, slideshowAudio.volume - 0.08);
      } else {
        clearInterval(fadeInterval);
        slideshowAudio.pause();
        slideshowAudio.currentTime = 0;
        slideshowAudio.volume = 0.85;
      }
    }, 80);
  }

  function updateMemory() {
    if (!SLIDESHOW_ITEMS.length) return;

    const item = SLIDESHOW_ITEMS[currentMemoryIndex];
    const token = ++activeLoadToken;
    stopSlideshowTimer();
    preloadUpcoming(currentMemoryIndex + 1);

    if (item.type === "video" && lightboxVideo) {
      lightboxVideo.muted = true;
      lightboxVideo.src = item.src;
      lightboxVideo.load();

      const onVideoReady = () => {
        if (token !== activeLoadToken) return;
        lightboxVideo.removeEventListener("canplay", onVideoReady);

        if (lightboxCaption) {
          lightboxCaption.textContent = item.caption || "A little memory ♡";
        }
        if (lightboxImage) lightboxImage.hidden = true;
        lightboxVideo.hidden = false;
        lightboxVideo.style.display = "block";

        if (slideshowIsPlaying) {
          lightboxVideo.play().catch(() => {
            slideshowTimer = setTimeout(() => nextMemory(), 3000);
          });
        }
      };

      if (lightboxVideo.readyState >= 3) {
        onVideoReady();
      } else {
        lightboxVideo.addEventListener("canplay", onVideoReady, { once: true });
      }
    } else if (lightboxImage) {
      const loader = new Image();
      loader.src = item.src;

      const onImageReady = () => {
        if (token !== activeLoadToken) return;

        if (lightboxVideo) {
          lightboxVideo.pause();
          lightboxVideo.hidden = true;
          lightboxVideo.style.display = "none";
          lightboxVideo.removeAttribute("src");
        }

        if (lightboxCaption) {
          lightboxCaption.textContent = item.caption || "A little memory ♡";
        }
        lightboxImage.hidden = false;
        lightboxImage.src = item.src;

        lightboxImage.classList.remove("changing");
        void lightboxImage.offsetWidth;
        lightboxImage.classList.add("changing");

        if (slideshowIsPlaying) {
          slideshowTimer = setTimeout(() => {
            nextMemory();
          }, SLIDE_DURATION);
        }
      };

      if (loader.complete) {
        onImageReady();
      } else {
        loader.onload = onImageReady;
        loader.onerror = onImageReady;
      }
    }
  }

  function openSlideshow() {
    if (!SLIDESHOW_ITEMS.length || !photoLightbox) return;

    currentMemoryIndex = 0;
    slideshowIsPlaying = true;
    if (slideshowPause) slideshowPause.textContent = "Ⅱ Pause";
    if (lightboxCaption) lightboxCaption.textContent = "";

    photoLightbox.classList.add("show");
    document.body.style.overflow = "hidden";

    startMusic();
    updateMemory();
  }

  function closeSlideshow() {
    activeLoadToken++;
    stopSlideshowTimer();
    slideshowIsPlaying = false;
    stopMusicWithFade();

    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.hidden = true;
      lightboxVideo.style.display = "none";
      lightboxVideo.removeAttribute("src");
    }

    if (photoLightbox) photoLightbox.classList.remove("show");
    document.body.style.overflow = "";
  }

  function nextMemory() {
    if (currentMemoryIndex < SLIDESHOW_ITEMS.length - 1) {
      currentMemoryIndex++;
      updateMemory();
    } else {
      closeSlideshow();
    }
  }

  preloadUpcoming(0);

  if (lightboxVideo) {
    lightboxVideo.addEventListener("ended", () => {
      if (slideshowIsPlaying) {
        nextMemory();
      }
    });

    lightboxVideo.addEventListener("error", () => {
      if (slideshowIsPlaying) {
        slideshowTimer = setTimeout(() => nextMemory(), 2000);
      }
    });
  }

  if (startMemoriesButton) {
    startMemoriesButton.addEventListener("click", openSlideshow);
  }

  if (closeButton) {
    closeButton.addEventListener("click", closeSlideshow);
  }

  if (slideshowPause) {
    slideshowPause.addEventListener("click", () => {
      const currentItem = SLIDESHOW_ITEMS[currentMemoryIndex];
      if (!currentItem) return;

      if (slideshowIsPlaying) {
        stopSlideshowTimer();
        slideshowIsPlaying = false;
        slideshowPause.textContent = "▶ Play";
        if (slideshowAudio) slideshowAudio.pause();
        if (currentItem.type === "video" && lightboxVideo) {
          lightboxVideo.pause();
        }
      } else {
        slideshowIsPlaying = true;
        slideshowPause.textContent = "Ⅱ Pause";
        if (slideshowAudio) slideshowAudio.play().catch(() => {});
        if (currentItem.type === "video" && lightboxVideo) {
          lightboxVideo.play().catch(() => {});
        } else {
          slideshowTimer = setTimeout(() => {
            nextMemory();
          }, SLIDE_DURATION);
        }
      }
    });
  }

  if (photoLightbox) {
    photoLightbox.addEventListener("click", (event) => {
      if (event.target === photoLightbox) closeSlideshow();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNote();
      if (photoLightbox && photoLightbox.classList.contains("show")) {
        closeSlideshow();
      }
    }
  });
});
