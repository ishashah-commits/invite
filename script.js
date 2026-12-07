/* ✏️ EDIT THESE ✏️ */
const CONFIG = {
  guestName: "Taral",
  hostName: "Isha Shah",
  lunchDate: "12th December",
  dinnerDate: "13th December",
  whatsappNumber: "",           // e.g. "919876543210" (country code, no + or spaces). Leave empty to hide the button.
  replyMessage: "Yes! I'll be there 💖"
};

const all = (sel) => document.querySelectorAll(sel);
all(".guest").forEach(e => e.textContent = CONFIG.guestName);
all(".d12").forEach(e => e.textContent = CONFIG.lunchDate);
all(".d13").forEach(e => e.textContent = CONFIG.dinnerDate);
document.getElementById("hostName").textContent = CONFIG.hostName;

const reply = document.getElementById("replyLink");
if (CONFIG.whatsappNumber) {
  reply.href = "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(CONFIG.replyMessage);
} else { reply.classList.add("off"); }

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* floating hearts */
const floaters = document.getElementById("floaters");
const bits = ["💖","🌸","✨","🌷","💕"];
function floatOne() {
  const s = document.createElement("span");
  s.textContent = bits[Math.floor(Math.random() * bits.length)];
  s.style.left = Math.random() * 100 + "vw";
  s.style.fontSize = 16 + Math.random() * 22 + "px";
  s.style.animationDuration = 8 + Math.random() * 8 + "s";
  floaters.appendChild(s);
  setTimeout(() => s.remove(), 17000);
}
if (!reduced) setInterval(floatOne, 900);

/* confetti on the final yes */
function celebrate() {
  if (reduced) return;
  const party = ["🎉","💖","🌸","✨","🥳","🎊","🌷"];
  for (let i = 0; i < 45; i++) {
    const c = document.createElement("span");
    c.className = "confetti";
    c.textContent = party[i % party.length];
    c.style.left = Math.random() * 100 + "vw";
    c.style.fontSize = 18 + Math.random() * 20 + "px";
    c.style.animationDuration = 2.5 + Math.random() * 2.5 + "s";
    c.style.animationDelay = Math.random() * 0.8 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 6500);
  }
}

/* visit tracking (GoatCounter): shows which pages he reached and what he tapped */
function track(name, title) {
  try {
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: name, title: title || name, event: true });
    }
  } catch (e) {}
}
const stepNames = ["", "1-reminder-page", "2-still-waiting-page", "3-invitation-page", "4-said-YES"];

/* page flow */
const cards = [...all(".card")];
const dots = [...all(".dots i")];
let step = 0;
function go(n) {
  cards[step].classList.add("hidden");
  step = n;
  cards[step].classList.remove("hidden");
  dots.forEach((d, i) => d.classList.toggle("on", i <= Math.min(step, 2)));
  if (step === cards.length - 1) { celebrate(); document.querySelector(".dots").classList.add("hidden"); }
  track(stepNames[step + 1] || "step-" + (step + 1));
  window.scrollTo(0, 0);
}
all(".next").forEach(b => b.addEventListener("click", () => go(step + 1)));

/* the cutely annoying "No" */
const nagging = [
  ["You hate me, don't you? 🥺", "It's okay. I'll just sit here. Alone. With my teddy."],
  ["You don't want to be with me… 😢", "And I even saved you the best seat."],
  ["You have changed, " + CONFIG.guestName + " 💔", "You used to say yes to me. (I'm pretty sure.)"],
  ["Teddy is crying now 😭", "Look what you did. He's so small."],
  ["Okay, okay, one more try 🥹", "Just lunch and dinner. And a little bit of everything in between."],
  ["Fine, I'll make it easy… 🧸", "The No button got shy and ran away."]
];
let nags = 0;
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const askCard = document.getElementById("askCard");
noBtn.addEventListener("click", () => {
  if (nags >= nagging.length) { go(step + 1); return; }
  track("tapped-NO-" + (nags + 1));
  const [title, text] = nagging[nags++];
  document.getElementById("askTitle").textContent = title;
  document.getElementById("askText").textContent = text;
  document.getElementById("askSmall").textContent = "Please? 🌙";
  askCard.classList.add("sad");
  yesBtn.style.transform = "scale(" + (1 + nags * 0.06) + ")";
  yesBtn.textContent = ["Yes, I'll come 💖","Okay, yes 🥹","Fine, yes! 😭","Yes, stop crying 🧸","Yes, please smile 🥺","YES 💖💖💖"][nags - 1];
  noBtn.style.transform = "scale(" + Math.max(0.5, 1 - nags * 0.1) + ")";
  noBtn.style.opacity = Math.max(0.35, 1 - nags * 0.12);
  if (nags === nagging.length) { noBtn.textContent = "Yes 🥹"; noBtn.className = "yes alt"; noBtn.style.transform = ""; noBtn.style.opacity = ""; }
});

/* opened the link */
window.addEventListener("load", () => setTimeout(() => track("0-opened-link"), 600));
