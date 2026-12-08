const schedule = [
    { img: "img/mebh+asleep-zzz.png", text: "mebh is currently asleep...", phase: "Midnight", night: true, sky: "linear-gradient(to bottom, #070b19, #141e30)" },
    { img: "img/mebh+asleep-zzz.png", text: "mebh is currently asleep...", phase: "Deep Night", night: true, sky: "linear-gradient(to bottom, #090d1e, #18243a)" },
    { img: "img/mebh+asleep-zzz.png", text: "mebh is currently asleep...", phase: "Deep Night", night: true, sky: "linear-gradient(to bottom, #0b1024, #1c2a44)" },
    { img: "img/mebh+asleep-zzz.png", text: "mebh is currently asleep...", phase: "Late Night", night: true, sky: "linear-gradient(to bottom, #0f1630, #233352)" },
    { img: "img/mebh+asleep-1.png", text: "mebh is currently asleep...", phase: "Pre-Dawn", night: true, sky: "linear-gradient(to bottom, #162040, #3a466e)" },
    { img: "img/mebh+asleep-2.png", text: "mebh is currently asleep...", phase: "Dawn", night: true, sky: "linear-gradient(to bottom, #2c355e, #c97b84)" },
    { img: "img/mebh+wakingup.png", text: "mebh is starting to stir...", phase: "Sunrise", night: false, sky: "linear-gradient(to bottom, #5b78a8, #f7a87c)" },
    { img: "img/mebh+awake-1.png", text: "mebh is ready for a new day!", phase: "Early Morning", night: false, sky: "linear-gradient(to bottom, #74b0e0, #fde2a3)" },
    { img: "img/mebh+awake-1.png", text: "mebh is waiting for breakfast!", phase: "Morning", night: false, sky: "linear-gradient(to bottom, #6ec3f4, #d9f1ff)" },
    { img: "img/mebh+shoe-1.png", text: "mebh is taking a nap on a shoe", phase: "Morning", night: false, sky: "linear-gradient(to bottom, #5bb7f0, #ccebff)" },
    { img: "img/mebh+box.png", text: "mebh is playing in a box she found!", phase: "Late Morning", night: false, sky: "linear-gradient(to bottom, #3b9ae3, #b3ddff)" },
    { img: "img/mebh+sunbath-1.png", text: "mebh is basking in the sun", phase: "Noon", night: false, sky: "linear-gradient(to bottom, #2f8ee0, #a6d6ff)" },
    { img: "img/mebh+sunbath-2.png", text: "mebh is looking at birds", phase: "Early Afternoon", night: false, sky: "linear-gradient(to bottom, #3795e3, #b5dcff)" },
    { img: "img/mebh+laptop.png", text: "mebh thinks you need a break from work", phase: "Afternoon", night: false, sky: "linear-gradient(to bottom, #489fe6, #c7e4ff)" },
    { img: "img/mebh+belly-1.png", text: "mebh wants to play!", phase: "Afternoon", night: false, sky: "linear-gradient(to bottom, #5ba8e8, #dcecff)" },
    { img: "img/mebh+awake-1.png", text: "mebh is batting a toy mouse under the couch", phase: "Late Afternoon", night: false, sky: "linear-gradient(to bottom, #6ca6dc, #f5e0c3)" },
    { img: "img/mebh+asleep-3.png", text: "mebh is taking her afternoon nap", phase: "Golden Hour", night: false, sky: "linear-gradient(to bottom, #6c87bd, #f7b279)" },
    { img: "img/mebh+asleep-2.png", text: "mebh is still napping (hard work being a cat)", phase: "Sunset", night: false, sky: "linear-gradient(to bottom, #4a5989, #e87a64)" },
    { img: "img/mebh+lounge-1.png", text: "mebh is waiting for you to come home", phase: "Dusk", night: true, sky: "linear-gradient(to bottom, #2b335c, #9c526b)" },
    { img: "img/mebh+lounge-1.png", text: "mebh is enjoying her dinner", phase: "Twilight", night: true, sky: "linear-gradient(to bottom, #1b2242, #4d3a63)" },
    { img: "img/mebh+asleep-4.png", text: "mebh is dozing off...", phase: "Evening", night: true, sky: "linear-gradient(to bottom, #121833, #293354)" },
    { img: "img/mebh+asleep-5.png", text: "mebh is getting ready for bed...", phase: "Night", night: true, sky: "linear-gradient(to bottom, #0d1229, #1d2745)" },
    { img: "img/mebh+asleep-3.png", text: "mebh is currently asleep... ", phase: "Late Night", night: true, sky: "linear-gradient(to bottom, #090e21, #16203b)" }
  ];

  /* ---------- diamond grid ---------- */
  const DIAMOND_SIZE = 44;            // smaller cells; the diamond is drawn smaller still in CSS
  const PALETTE = ["#ff6b9d", "#ffd166", "#06d6a0", "#4cc9f0", "#b388ff", "#ff9f1c"];
  const COLOR_EVERY_MS = 6000;        // how often the whole grid moves to the next color
  const diamondsEl = document.getElementById("diamonds");
  let colorIndex = 0;
  
  function buildDiamonds() {
    const cols = Math.ceil(window.innerWidth / DIAMOND_SIZE) + 1;
    const rows = Math.ceil(window.innerHeight / DIAMOND_SIZE) + 1;
    diamondsEl.style.gridTemplateColumns = `repeat(${cols}, ${DIAMOND_SIZE}px)`;
    diamondsEl.style.gridAutoRows = `${DIAMOND_SIZE}px`;
    diamondsEl.innerHTML = "<i></i>".repeat(cols * rows);
  }
  
  function nextDiamondColor() {
    diamondsEl.style.setProperty("--dc", PALETTE[colorIndex % PALETTE.length]);
    colorIndex++;
  }
  
  // register --dc as a real color so the browser can fade between values
  if (window.CSS && CSS.registerProperty) {
    try {
      CSS.registerProperty({ name: "--dc", syntax: "<color>", inherits: true, initialValue: PALETTE[0] });
    } catch (e) { /* already registered */ }
  }
  nextDiamondColor();
  setInterval(nextDiamondColor, COLOR_EVERY_MS);

  /* ---------- floating elements ---------- */
// Each .floater drifts in a straight line and bounces off the screen edges
// and off a padded box around the cat, so it never touches the cat.
const catEl = document.getElementById("cat-photo");
const SPEED = 40;        // pixels per second
const CAT_GAP = 16;      // breathing room around the cat, in px
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const floaters = [...document.querySelectorAll(".floater")].map((el, i) => {
  const angle = Math.random() * Math.PI * 2;
  const speed = reduceMotion ? 0 : SPEED * (0.8 + Math.random() * 0.4);
  return { el, i, x: 0, y: 0, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, placed: false };
});

function tick(now, last) {
  const dt = Math.min((now - last) / 1000, 0.05);
  const W = window.innerWidth;
  const H = window.innerHeight;
  const cat = catEl.getBoundingClientRect();
  const box = { l: cat.left - CAT_GAP, r: cat.right + CAT_GAP, t: cat.top - CAT_GAP, b: cat.bottom + CAT_GAP };

  for (const f of floaters) {
    const w = f.el.offsetWidth;
    const h = f.el.offsetHeight;

    if (!f.placed) {                       // start each one in a different corner
      f.x = f.i % 2 === 0 ? 20 : W - w - 20;
      f.y = f.i < 2 ? 20 : H - h - 20;
      f.placed = true;
    }

    f.x += f.vx * dt;
    f.y += f.vy * dt;

    // screen edges
    if (f.x < 0) { f.x = 0; f.vx = Math.abs(f.vx); }
    if (f.x + w > W) { f.x = Math.max(0, W - w); f.vx = -Math.abs(f.vx); }
    if (f.y < 0) { f.y = 0; f.vy = Math.abs(f.vy); }
    if (f.y + h > H) { f.y = Math.max(0, H - h); f.vy = -Math.abs(f.vy); }

    // cat: push out along the side with the smallest overlap
    const ox = Math.min(f.x + w, box.r) - Math.max(f.x, box.l);
    const oy = Math.min(f.y + h, box.b) - Math.max(f.y, box.t);
    if (ox > 0 && oy > 0) {
      if (ox < oy) {
        const left = f.x + w / 2 < (box.l + box.r) / 2;
        f.x = left ? box.l - w : box.r;
        f.vx = left ? -Math.abs(f.vx) : Math.abs(f.vx);
      } else {
        const above = f.y + h / 2 < (box.t + box.b) / 2;
        f.y = above ? box.t - h : box.b;
        f.vy = above ? -Math.abs(f.vy) : Math.abs(f.vy);
      }
    }

    f.el.style.transform = `translate(${f.x}px, ${f.y}px)`;
  }
  requestAnimationFrame(t => tick(t, now));
}
requestAnimationFrame(t => tick(t, t));

/* ---------- main loop ---------- */
let currentHour = -1;
let testMinutes = null;   // TEMP: null = use the real clock

function getEffectiveHour() {
  return testMinutes === null ? new Date().getHours() : Math.floor(testMinutes / 60);
}

function formatClock(totalMinutes) {
  const h24 = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  const period = h24 >= 12 ? "pm" : "am";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${period}`;
}

function updatePage() {
  const hour = getEffectiveHour();

  const now = new Date();
  const mins = testMinutes === null ? now.getHours() * 60 + now.getMinutes() : testMinutes;
  document.getElementById("clock").textContent = formatClock(mins);
  document.getElementById("date").textContent = now.toLocaleDateString("en-US",
    { weekday: "long", month: "long", day: "numeric" });   // shown lowercase via CSS

  if (hour !== currentHour) {
    currentHour = hour;
    const entry = schedule[hour];
    const imgEl = document.getElementById("cat-photo");

    imgEl.src = entry.img;
    imgEl.alt = entry.text;
    document.getElementById("activity").textContent = entry.text;

    document.body.style.background = entry.sky;
    document.body.classList.toggle("night", entry.night);
  }
}

/* ---------- TEMP: test slider (delete when done) ---------- */
const slider = document.getElementById('timeSlider');
const display = document.getElementById('timeDisplay');

function formatMinutesToTime(totalMinutes) {
  const hours24 = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${String(hours12).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`;
}

function updateTime() {
  testMinutes = Number(slider.value);
  display.textContent = formatMinutesToTime(testMinutes);
  updatePage();
}
slider.addEventListener('input', updateTime);

document.getElementById('liveBtn').addEventListener('click', () => {
  testMinutes = null;
  const now = new Date();
  slider.value = now.getHours() * 60 + now.getMinutes();
  display.textContent = formatMinutesToTime(Number(slider.value));
  updatePage();
});

(() => {
  const now = new Date();
  slider.value = now.getHours() * 60 + now.getMinutes();
  display.textContent = formatMinutesToTime(Number(slider.value));
})();
/* ---------- end TEMP ---------- */

window.addEventListener("resize", buildDiamonds);
buildDiamonds();
updatePage();
setInterval(updatePage, 1000);
  
//   /* ---------- one line of text circling mebh ---------- */
//   const stageEl = document.getElementById("stage");
//   const ringPath = document.getElementById("ring-path");
//   const ringSvg = document.getElementById("ring");
//   const ringText = document.getElementById("ring-text");
//   const ringTextPath = document.getElementById("ring-textpath");
//   let currentText = "";
  
//   function layoutRing() {
//     const w = stageEl.clientWidth;
//     const h = stageEl.clientHeight;
//     const r = Math.min(w, h) * 0.46;
//     const cx = w / 2, cy = h / 2;
//     ringSvg.setAttribute("viewBox", `0 0 ${w} ${h}`);
//     // full circle, starting at the top
//     ringPath.setAttribute("d",
//       `M ${cx} ${cy - r} a ${r} ${r} 0 1 1 0 ${2 * r} a ${r} ${r} 0 1 1 0 ${-2 * r}`);
  
//     // repeat the sentence so one continuous line fills the whole loop
//     const circumference = 2 * Math.PI * r;
//     const fontSize = parseFloat(getComputedStyle(ringText).fontSize) || 28;
//     const unit = currentText + "   ✦   ";
//     const reps = Math.max(1, Math.round(circumference / (unit.length * fontSize * 0.5)));
//     ringTextPath.textContent = unit.repeat(reps);
//     ringText.setAttribute("textLength", circumference);
//     ringText.setAttribute("lengthAdjust", "spacing");
//   }
  
//   function setWords(text) {
//     currentText = text.trim();
//     layoutRing();
//   }
  
// //   /* ---------- main loop ---------- */
// //   let currentHour = -1;
  
// //   function updatePage() {
// //     const now = new Date();
// //     const hour = now.getHours();
  
// //     document.getElementById("clock").textContent = now.toLocaleTimeString();
  
// //     if (hour !== currentHour) {
// //       currentHour = hour;
// //       const entry = schedule[hour];
// //       const imgEl = document.getElementById("cat-photo");
  
// //       imgEl.src = entry.img;
// //       imgEl.alt = entry.text;
// //       document.getElementById("activity").textContent = entry.text;
// //       document.getElementById("sky-label").textContent = entry.phase;
// //       setWords(entry.text);
  
// //       document.body.style.background = entry.sky;
// //       document.body.classList.toggle("night", entry.night);
// //     }
// //   }
  
// //   window.addEventListener("resize", () => { buildDiamonds(); layoutRing(); });
// //   buildDiamonds();
// //   updatePage();
// //   setInterval(updatePage, 1000);

// let currentHour = -1;
// let testMinutes = null;   // TEMP: null = use the real clock

// function getEffectiveHour() {
//   return testMinutes === null ? new Date().getHours() : Math.floor(testMinutes / 60);
// }

// function updatePage() {
//   const now = new Date();
//   const hour = getEffectiveHour();

//   document.getElementById("clock").textContent = now.toLocaleTimeString();

//   if (hour !== currentHour) {
//     currentHour = hour;
//     const entry = schedule[hour];
//     const imgEl = document.getElementById("cat-photo");

//     imgEl.src = entry.img;
//     imgEl.alt = entry.text;
//     document.getElementById("activity").textContent = entry.text;
//     document.getElementById("sky-label").textContent = entry.phase;
//     setWords(entry.text);
    
//     console.log(`Hour changed to ${hour}: ${entry.text}`);

//     document.body.style.background = entry.sky;
//     document.body.classList.toggle("night", entry.night);
//   }
// }

// /* ---------- TEMP: test slider (delete when done!!!) ---------- */
// const slider = document.getElementById('timeSlider');
// const display = document.getElementById('timeDisplay');

// function formatMinutesToTime(totalMinutes) {
//   const hours24 = Math.floor(totalMinutes / 60);
//   const minutes = totalMinutes % 60;
//   const period = hours24 >= 12 ? 'PM' : 'AM';
//   const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
//   return `${String(hours12).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`;
// }

// function updateTime() {
//   testMinutes = Number(slider.value);
//   display.textContent = formatMinutesToTime(testMinutes);
//   updatePage();   // apply the scene for the slider's hour right away
// }

// slider.addEventListener('input', updateTime);

// document.getElementById('liveBtn').addEventListener('click', () => {
//   testMinutes = null;
//   const now = new Date();
//   slider.value = now.getHours() * 60 + now.getMinutes();
//   display.textContent = formatMinutesToTime(Number(slider.value));
//   updatePage();
// });

// // start on the real time, shown on the slider
// (() => {
//   const now = new Date();
//   slider.value = now.getHours() * 60 + now.getMinutes();
//   display.textContent = formatMinutesToTime(Number(slider.value));
// })();
// /* ---------- end TEMP ---------- */

// window.addEventListener("resize", () => { buildDiamonds(); layoutRing(); });
// buildDiamonds();
// updatePage();
// setInterval(updatePage, 1000);
