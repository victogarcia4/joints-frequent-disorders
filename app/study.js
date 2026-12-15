const shots = [{"title": "Joint surfaces", "group": "Normal anatomy", "site": "Articular cartilage", "definition": "Smooth surfaces glide past each other.", "start": 0.0, "end": 6.800666666666666, "alt": "Smooth opposing cartilage surfaces glide over a narrow fluid space.", "priority": false, "time": 1.0}, {"title": "Osteoarthritis", "group": "Degenerative", "site": "Cartilage and bone", "definition": "Cartilage breaks down. Bone remodels and may form spurs.", "start": 6.800666666666666, "end": 17.122, "alt": "A rough, thin surface and marginal bony outgrowth replace the smooth knee contour.", "priority": true, "time": 6.990666666666667}, {"title": "Degenerative disc disease", "group": "Degenerative", "site": "Intervertebral disc", "definition": "The disc can lose water and height.", "start": 17.122, "end": 24.782666666666668, "alt": "A flattened, fissured disc sits between two vertebral bodies.", "priority": false, "time": 17.312}, {"title": "Rheumatoid arthritis", "group": "Inflammatory", "site": "Synovial membrane", "definition": "Autoimmune inflammation can damage the joint.", "start": 24.782666666666668, "end": 35.86266666666667, "alt": "The synovial lining is thick and red beside the articular surfaces.", "priority": true, "time": 25.432666666666666}, {"title": "Psoriatic arthritis", "group": "Inflammatory", "site": "Joints and attachments", "definition": "Inflammatory arthritis associated with psoriasis.", "start": 35.86266666666667, "end": 43.752, "alt": "Soft tissues around a joint near the fingernail are swollen.", "priority": false, "time": 36.05266666666667}, {"title": "Ankylosing spondylitis", "group": "Inflammatory", "site": "Spine and pelvis", "definition": "Inflammation often begins at the sacroiliac joints.", "start": 43.752, "end": 52.031333333333336, "alt": "Reddened areas border the sacrum on both sides.", "priority": false, "time": 43.942}, {"title": "Gout", "group": "Inflammatory", "site": "Synovial joint", "definition": "Monosodium urate crystals trigger inflammation.", "start": 52.031333333333336, "end": 63.900666666666666, "alt": "Slender needle-shaped crystals cluster in fluid near an immune cell.", "priority": true, "time": 52.681333333333335}, {"title": "Pseudogout (CPPD)", "group": "Inflammatory", "site": "Calcium pyrophosphate", "definition": "These crystals can trigger an acute joint flare.", "start": 63.900666666666666, "end": 77.27866666666667, "alt": "Short, diamond-shaped crystals appear beside an immune cell.", "priority": false, "time": 64.09066666666666}, {"title": "Sprain", "group": "Traumatic", "site": "Ligament", "definition": "A ligament stretches or tears as the joint moves too far.", "start": 77.27866666666667, "end": 87.59066666666666, "alt": "A partly frayed ligament stretches between bone attachments.", "priority": true, "time": 77.92866666666667}, {"title": "Ligament tear", "group": "Traumatic", "site": "Ligament fibers", "definition": "Part or all of a ligament ruptures.", "start": 87.59066666666666, "end": 96.01933333333334, "alt": "Some collagen fibers separate while others stay connected.", "priority": false, "time": 87.78066666666666}, {"title": "Meniscal tear", "group": "Traumatic", "site": "Knee fibrocartilage", "definition": "A split in the meniscus can change how the knee bears weight.", "start": 96.01933333333334, "end": 106.67266666666667, "alt": "A split crosses the inner edge of the meniscus on the right side of the image.", "priority": true, "time": 96.66933333333333}, {"title": "Septic arthritis", "group": "Infectious", "site": "Joint space", "definition": "Joint infection requires urgent medical care.", "start": 106.67266666666667, "end": 120.34933333333333, "alt": "Tiny round microbes cluster among large white blood cells in cloudy fluid.", "priority": false, "time": 106.86266666666667}, {"title": "Dislocation", "group": "Traumatic", "site": "Articular surfaces", "definition": "The joint surfaces lose contact completely.", "start": 120.34933333333333, "end": 129.21066666666667, "alt": "The humeral head moves clear of the shoulder socket.", "priority": true, "time": 120.99933333333334}, {"title": "Subluxation", "group": "Traumatic", "site": "Articular surfaces", "definition": "The surfaces shift but keep some contact.", "start": 129.21066666666667, "end": 135.18, "alt": "The humeral head shifts while retaining partial contact.", "priority": false, "time": 129.40066666666667}, {"title": "Joint instability", "group": "Structural and functional", "site": "Joint alignment", "definition": "The joint cannot reliably maintain alignment during movement.", "start": 135.18, "end": 140.70133333333334, "alt": "During motion the upper arm bone slips relative to the socket.", "priority": false, "time": 135.37}, {"title": "Joint hypermobility", "group": "Structural and functional", "site": "Range of motion", "definition": "A joint moves beyond its usual range.", "start": 140.70133333333334, "end": 148.27666666666667, "alt": "The forearm moves beyond the usual straight elbow position.", "priority": false, "time": 140.89133333333334}, {"title": "Bursitis", "group": "Periarticular", "site": "Bursa", "definition": "A fluid-filled sac becomes inflamed and may swell.", "start": 148.27666666666667, "end": 158.482, "alt": "A sac over the point of the elbow expands with fluid.", "priority": true, "time": 148.92666666666668}, {"title": "Adhesive capsulitis", "group": "Periarticular", "site": "Shoulder capsule", "definition": "Inflammation and fibrosis restrict shoulder motion.", "start": 158.482, "end": 166.17933333333335, "alt": "Thick bands of connective tissue wrap tightly around the shoulder joint.", "priority": false, "time": 158.672}, {"title": "Contracture", "group": "Structural and functional", "site": "Soft tissue", "definition": "Shortening or fibrosis persistently limits movement.", "start": 166.17933333333335, "end": 171.82866666666666, "alt": "Fibrous bands cross a bent elbow with the joint space still visible.", "priority": false, "time": 166.36933333333334}, {"title": "Ankylosis", "group": "Structural and functional", "site": "Joint fusion", "definition": "Fibrous or bony fusion restricts or stops movement.", "start": 171.82866666666666, "end": 178.65733333333333, "alt": "A continuous bridge of bone crosses a former joint space.", "priority": false, "time": 172.01866666666666}, {"title": "Tendinitis", "group": "Periarticular", "site": "Tendon", "definition": "The tendon that transmits force from muscle to bone is inflamed.", "start": 178.65733333333333, "end": 188.00933333333333, "alt": "The Achilles tendon shows a reddened area near its attachment to the heel.", "priority": true, "time": 179.30733333333333}, {"title": "Tendinopathy", "group": "Periarticular", "site": "Tendon function", "definition": "Pain and poor function may accompany fiber degeneration.", "start": 188.00933333333333, "end": 196.00533333333334, "alt": "A closer view shows the parallel fibers of the tendon.", "priority": false, "time": 188.19933333333333}, {"title": "Tenosynovitis", "group": "Periarticular", "site": "Tendon sheath", "definition": "The sleeve around a tendon becomes inflamed.", "start": 196.00533333333334, "end": 202.08133333333333, "alt": "A red, swollen sheath surrounds a pale gliding tendon.", "priority": false, "time": 196.19533333333334}, {"title": "Which structure changed?", "group": "Review", "site": "Structure and function", "definition": "Connect each change to the normal role of the tissue.", "start": 202.08133333333333, "end": 208.76066666666668, "alt": "A rough cartilage surface and a swollen lining appear side by side.", "priority": false, "time": 202.27133333333333}];
"use strict";
const $ = (id) => document.getElementById(id);
const video = $("film"),
  sound = $("listen"),
  experiment = $("explain");
let player = video,
  current = -1,
  shortcuts = true;
try {
  shortcuts = localStorage.getItem("joints-frequent-disorders-keys") !== "off";
} catch {}
// Browsers commonly block external caption requests under file://.
if (location.protocol === "file:" && typeof VTTCue === "function") {
  const track = video.querySelector("track");
  track.remove();
  const local = video.addTextTrack("captions", "English", "en");
  local.mode = "hidden";
  for (const [start, end, text] of localCues) local.addCue(new VTTCue(start,end,text));
}
const slides = chapters.map((_, i) => "scene" + i);
const stamp = (t) =>
  String(Math.floor(t / 60)).padStart(2, "0") +
  ":" +
  String(Math.floor(t % 60)).padStart(2, "0");
const press = (el, b) => el.setAttribute("aria-pressed", String(b));
$("chapters").innerHTML = chapters
  .map(
    (ch, i) =>
      "<button><b>" +
      String(i + 1).padStart(2, "0") +
      "</b><span>" +
      ch.title +
      "</span><time>" +
      stamp(ch.start) +
      "</time></button>",
  )
  .join("");
const buttons = [...$("chapters").children];
buttons.forEach(
  (b, i) =>
    (b.onclick = () =>
      jump(
        chapters[i].start + 0.46,
        !player.paused,
        window.innerWidth <= 1040,
      )),
);
function update() {
  const t = player.currentTime;
  const n = Math.max(
    0,
    chapters.findLastIndex((ch) => ch.start <= t),
  );
  const ch = chapters[n];
  if (n !== current) {
    buttons.forEach((b, i) => b.setAttribute("aria-current", String(i === n)));
    $("where").textContent = String(n + 1).padStart(2, "0") + "  /  " + ch.loc;

    current = n;
  }
  const frame = Math.max(0, shots.findLastIndex(shot=>shot.start<=t));
  const still = $("still").querySelector("img");
  if(still.dataset.frame!==String(frame)){
    still.dataset.frame=String(frame);
    still.src="media/shot"+frame+".jpg";
    still.alt=shots[frame].title+". "+shots[frame].alt;
    $("where").textContent=String(n+1).padStart(2,"0")+"  /  "+shots[frame].title;
  }
  const phrase = ch.lines.findLast((l) => l[0] <= t);
  $("words").textContent =
    t >= ch.end
      ? "Created by Dr. Victor Garcia Martinez, MSN-FNP, RN · Lone Star College-North Harris"
      : phrase?.[2] || (n === 0 ? ch.lines[0][2] : descriptions[n]);
  $("watch").textContent = player.ended
    ? "Replay journey"
    : player.paused
      ? "Play journey"
      : "Pause journey";
}
function toggle() {
  if (player.paused)
    player.play().catch(() => {
      $("words").textContent = "Use the media controls to start playback.";
    });
  else player.pause();
}
function jump(t, resume = false, focus = false) {
  experiment.pause();
  player.pause();
  player.currentTime = t;
  update();
  if (resume) toggle();
  if (focus) {
    $("journey").focus();
    $("journey").scrollIntoView({ block: "start" });
  }
}
function mode(reduce) {
  const next = reduce ? sound : video;
  if (next === player) return;
  player.pause();
  const t = player.currentTime;
  next.preload = "metadata";
  next.volume = player.volume;
  next.muted = player.muted;
  next.playbackRate = player.playbackRate;
  next.currentTime = t;
  player = next;
  video.hidden = reduce;
  $("still").hidden = !reduce;
  press($("motion"), reduce);
  $("cc").hidden = reduce;
  update();
}
$("watch").onclick = toggle;
$("motion").onclick = () => mode(player === video);
document.addEventListener("lsc-accessibility-change", (e) =>
  mode(e.detail.reduceMotion),
);
mode(window.LSCAccessibility?.prefersReducedMotion() || false);
for (const el of [sound, video]) {
  for (const ev of ["play", "timeupdate", "pause", "ended", "seeked"])
    el.addEventListener(ev, () => {
      if (el === player) update();
    });
  el.onplay = () => experiment.pause();
  el.onratechange = () => {
    if (el === player) {
      $("rate").value = el.playbackRate + "×";
      experiment.playbackRate = el.playbackRate;
    }
  };
  el.onvolumechange = () => {
    experiment.volume = el.volume;
    experiment.muted = el.muted;
  };
}
experiment.onplay = () => player.pause();
$("rate").onchange = () =>
  (player.defaultPlaybackRate = player.playbackRate =
    parseFloat($("rate").value));
function captions() {
  const track = video.textTracks[0];
  track.mode = track.mode === "showing" ? "disabled" : "showing";
  press($("cc"), track.mode === "showing");
}
$("cc").onclick = captions;
video.textTracks.onchange = () =>
  press($("cc"), video.textTracks[0].mode === "showing");
update();
function showDialog(script) {
  player.pause();
  experiment.pause();
  $("dialogtitle").textContent = script ? "Transcript" : "Keyboard shortcuts";
  $("inside").innerHTML = script
    ? '<a href="transcript.txt">Descriptive transcript</a>' +
      chapters
        .map(
          (ch, i) =>
            "<h3>" +
            ch.title +
            '</h3><p class="muted">' +
            descriptions[i] +
            "</p>" +
            ch.lines
              .map(
                ([t, end, s]) =>
                  '<button data-sec="' +
                  t +
                  '"><time>' +
                  stamp(t) +
                  "</time>" +
                  s +
                  "</button>",
              )
              .join(""),
        )
        .join("")
    : "<p><b>K</b> plays or pauses the journey.</p><p><b>J</b> goes back 10 seconds. <b>L</b> skips ahead 10 seconds.</p><p><b>C</b> toggles video captions.</p><p><b>T</b> opens the transcript. Select a line to hear it.</p><p><b>Alt + A</b> opens accessibility preferences.</p><p><b>Escape</b> closes a dialog.</p><p>These shortcuts are active outside media controls, form fields and dialogs.</p>";
  if (!script) {
    const label = document.createElement("label"),
      checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = shortcuts;
    checkbox.onchange = () => {
      shortcuts = checkbox.checked;
      try {
        localStorage.setItem("joints-frequent-disorders-keys", shortcuts ? "on" : "off");
      } catch {}
    };
    label.append(checkbox, "Enable single-letter shortcuts");
    $("inside").prepend(label);
  }
  $("modal").showModal();
  $("modal").scrollTop = 0;
}
$("inside").onclick = (e) => {
  const b = e.target.closest("[data-sec]");
  if (b) {
    $("modal").close();
    jump(+b.dataset.sec, true, true);
  }
};
$("script").onclick = () => showDialog(true);
$("keys").onclick = () => showDialog(false);
$("close").onclick = () => $("modal").close();
document.addEventListener("keydown", (e) => {
  if (
    !shortcuts ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    document.querySelector("dialog[open]") ||
    e.target.closest("input,select,audio,video,textarea")
  )
    return;
  const key = e.key.toLowerCase();
  if (key === "k") toggle();
  if (key === "j" || key === "l")
    jump(
      Math.max(
        0,
        Math.min(
          player.duration || chapters.at(-1).end + 4,
          player.currentTime + (key === "j" ? -10 : 10),
        ),
      ),
      !player.paused,
    );
  if (key === "c" && player === video) captions();
  if (key === "t") showDialog(true);
});

// Keep each exercise in progress when learners switch to the atlas or another activity.
document.querySelector(".studyLink").onclick = () => {
  player.pause();
  experiment.pause();
};
document.querySelectorAll("[data-view]").forEach((button) => {
  button.onclick = () => {
    player.pause();
    experiment.pause();
    document
      .querySelectorAll("[data-view]")
      .forEach((b) => press(b, b === button));
    document
      .querySelectorAll(".activity")
      .forEach((panel) => (panel.hidden = panel.id !== button.dataset.view));
  };
});
function shuffle(items) {
  const pool = [...items];
  for (let j = pool.length - 1; j > 0; j--) {
    const i = Math.floor(Math.random() * (j + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool;
}
function photo(pic, tissue) {
  pic.src = "slides/" + tissue.id + ".jpg";
  pic.alt = tissue.shape;
}
function deck(root, title, build) {
  let cards, n, points;
  function restart(focus = true) {
    cards = build();
    n = points = 0;
    render(focus);
  }
  function render(focus) {
    const { item, prompt, choices, why, correct } = cards[n];
    if (item) photo($("specimen"), item);
    root.innerHTML =
      '<div class="row"><h2 class="grow">' +
      title +
      '</h2><button class="reset">Restart</button></div>' +
      '<p class="muted">' +
      (n + 1) +
      " of " +
      cards.length +
      ' · <span class="points">' +
      points +
      "</span> correct on the first try</p>" +
      '<h3 tabindex="-1">' +
      prompt +
      '</h3><div class="answers"></div>' +
      '<p class="feedback" role="status"></p><button class="primary advance" hidden>Next</button>';
    const next = root.querySelector(".advance");
    const status = root.querySelector(".feedback");
    const answers = root.querySelector(".answers");
    root.querySelector(".reset").onclick = () => restart();
    if (focus) {
      root.querySelector("h3").focus({ preventScroll: true });
      (item ? $("identify") : root).scrollIntoView({ block: "start" });
    }
    let first = true,
      solved = false;
    choices.forEach((choice, i) => {
      const b = document.createElement("button");
      b.textContent = choice;
      b.onclick = () => {
        if (solved || b.getAttribute("aria-disabled") === "true") return;
        b.setAttribute("aria-disabled", "true");
        if (i !== correct) {
          first = false;
          b.textContent = choice + " · Try again";
          b.className = "miss";
          status.textContent =
            "Try another answer. " +
            (item
              ? item.shape
              : "Look for the choice that connects the structure with its function.");
          return;
        }
        solved = true;
        if (first) points++;
        root.querySelector(".points").textContent = points;
        b.textContent = choice + " · Correct";
        b.className = "success";
        for (const other of answers.children)
          other.setAttribute("aria-disabled", "true");
        status.textContent = "Correct. " + why;
        if (n === cards.length - 1) {
          status.textContent +=
            " You finished with " +
            points +
            " of " +
            cards.length +
            " correct on the first try.";
          next.textContent = "Try a new round";
        }
        next.hidden = false;
      };
      answers.append(b);
    });
    next.onclick = () => {
      n++;
      if (n === cards.length) restart();
      else render(true);
    };
  }
  restart(false);
}
function specimenCard(t, show) {
  const similar = shuffle(atlas.filter((a) => a !== t && a.group === t.group));
  const rest = shuffle(atlas.filter((a) => a !== t && a.group !== t.group));
  const options = shuffle([t, ...similar.concat(rest).slice(0, 3)]);
  return {
    item: show ? t : null,
    prompt: show ? "Which term best fits this view?" : t.job,
    choices: options.map((x) => x.name),
    correct: options.indexOf(t),
    why: t.name + " · " + t.site + ". " + (show ? t.job : t.shape),
  };
}
deck($("idRound"), "Identify the image", () => {
  return shuffle(atlas).map((t) => specimenCard(t, true));
});
deck($("jobRound"), "Match each description to a term", () =>
  shuffle(atlas).map((t) => specimenCard(t, false)),
);
deck($("testRound"), "Check your understanding", () =>
  shuffle(questions).map(([prompt, choices, correct, why]) => ({
    prompt,
    choices,
    correct,
    why,
  })),
);

atlas.forEach((t, i) => $("slide").add(new Option(t.id + " · " + t.name, i)));
function selectSlide(i) {
  i = (i + atlas.length) % atlas.length;
  $("slide").selectedIndex = i;
  const t = atlas[i];
  photo($("atlasPic"), t);
  $("reference").hidden = !t.photo;
  if (t.photo) {
    $("labRef").src="slides/ref"+t.chapter+".webp";
    $("labRef").alt=t.photo;
    $("reference").querySelector("figcaption").textContent=t.photo;
  }
  $("full").href = $("atlasPic").src;
  $("facts").innerHTML =
    '<p class="muted">' +
    t.group +
    " · View " +
    t.id +
    "</p><h3>" +
    t.name +
    "</h3><p><b>Visual clue</b> " +
    t.shape +
    "</p><p><b>Context</b> " +
    t.site +
    ".</p><p><b>Significance</b> " +
    t.job +
    "</p>";
  $("revisit").hidden = t.chapter === undefined;
  $("revisit").onclick = () =>
    jump(chapters[t.chapter].start + 0.38, true, true);
}
$("slide").onchange = () => selectSlide($("slide").selectedIndex);
$("nextSlide").onclick = () => selectSlide($("slide").selectedIndex + 1);
$("prevSlide").onclick = () => selectSlide($("slide").selectedIndex - 1);
selectSlide(0);
problems.forEach(([s], i) => $("condition").add(new Option(s, i)));
function reveal(visible) {
  $("effect").hidden = !visible;
  $("reveal").textContent = visible ? "Hide explanation" : "Reveal explanation";
  $("reveal").setAttribute("aria-expanded", String(visible));
  if (!visible) experiment.pause();
}
function setCase() {
  const i = $("condition").selectedIndex;
  reveal(false);
  const [, question, scene] = problems[i];
  $("predict").textContent = question;
  $("result").textContent = cases[i];
  experiment.src = "media/case" + i + ".mp3";
  $("casepic").src = "media/scene" + scene + ".jpg";
  $("casepic").alt = descriptions[scene];
}
$("condition").onchange = setCase;
$("reveal").onclick = () => reveal($("effect").hidden);
setCase();

if (location.protocol === "file:" || location.pathname.includes("/joints-frequent-disorders/app/")) $("home").href = $("home").dataset.local;

document.querySelectorAll("[data-shot]").forEach(b=>{
 b.addEventListener("click",()=>{
  const shot=shots[Number(b.dataset.shot)];
  jump(Math.max(shot.start+.12,shot.time-.12),true,true);
 });
});
