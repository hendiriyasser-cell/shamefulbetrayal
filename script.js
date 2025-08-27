// === GAME STEPS ===
const steps = [
  {
    question: "Do you really want to see this?there's no going back 👀",
    options: { yes: "next", no: "fucking rude, reconsider" }
  },
  {
    question: "ya benti mthabta? 🤔",
    options: { yes: "confession", no: "not ur first time here huh, it's a dead end riri i dont have all the time in the world lmao" }
  }
];

// === CONFESSION PARAGRAPHS ===
const confessionParagraphs = [
  "let me start by saying coding is way harder than i thought it'll be 😭😭😭, i was gonna include interactive images and sounds but apparently im too dense for it, one wrong line and everything collapses, so ill humbly settle for this 😔😔",
  "u might be wondering what this is all about, or not; fairly certain the floating hearts gave it away 😔. this is my shameful betrayal as the background music suggests, a twisted way of doing it i know, but it seemed way better in my head",
  "we've been friends for like 7 years now, we weren't that close before the last couple of years but as we got closer, i've grown to admire certain traits about u: your sense of humour, your smile 😔, your kindness, our similar interests, your eyes, your hair. did i mention your smile? all the aspects of yourself i happened to witness were like colorful gems glittering in the sun, each reflecting its own colorful ray",
  "now don't get me wrong, i still think i don't know u that well, but u happen to tick plenty of the boxes of what i look for in someone. you are one of the very few genuine friends that i have and i feel awful for doing this",
  "then again, it is because i care about our friendship that i'm doing this. i'd rather be honest than feel burdened by the potential of what could've been. and if this bud has no way of blossoming, it's easier to deal with while still in the soil.",
  "even if that's the case, it still feels extremely selfish of me; so as i'm writing the words it is no longer a declaration of feelings or anything, it is an admission of guilt, i am doing something i shouldn't be doing and i'm sorry",
  "so i guess what i'm wanting to say is that i like u, and i'm doing this for the far-fetched possibility that u might feel the same or at least be open to think about it. and if not, it's really not gonna be an issue in our friendship, not from my end at least. i just wanted to be as honest about things as i can be",
  "so bch mntawelch alik, i leave u with this: see me for who i truly am and feel free to look away."
];

let step = 0;
let confessionMade = false;
let confessionPage = 0;

// --- SHOW CURRENT STEP ---
function showStep() {
  const question = document.getElementById("question");
  const options = document.getElementById("options");
  const current = steps[step];

  question.innerHTML = current.question;
  options.innerHTML = `
    <button onclick="nextStep('yes')">Yes</button>
    <button onclick="nextStep('no')">No</button>
  `;
}

function nextStep(choice) {
  const question = document.getElementById("question");
  const current = steps[step];

  if (choice === "yes") {
    step++;
    if (step < steps.length) showStep();
    else showConfession(); // trigger multi-page confession
  } else {
    question.innerHTML = current.options.no;
  }
}

// --- MULTI-PAGE CONFESSION ---
function showConfession() {
  const game = document.getElementById("game");
  confessionMade = true;

  // Switch theme to pink when confession starts
  document.body.classList.remove("dark-theme");
  document.body.classList.add("pink-theme");

  game.innerHTML = `
    <p>${confessionParagraphs[confessionPage]}</p>
    <button id="nextConfession">Next</button>
  `;

  document.getElementById("nextConfession").onclick = () => {
    confessionPage++;
    if (confessionPage < confessionParagraphs.length) {
      showConfession();
    } else {
      // Last page shows final yes/no options
      game.innerHTML = `
        <p>${confessionParagraphs[confessionPage-1]}</p>
        <button onclick="finalAnswer('yes')">ill think about it</button>
        <button onclick="finalAnswer('no')">fech ynayek hedha </button>
      `;
      createFloatingHearts();
    }
  }
}

// --- FINAL ANSWER ---
function finalAnswer(choice) {
  const game = document.getElementById("game");
  if (choice === "yes") {
    game.innerHTML = "<h2>questionable decision </h2>";
    createFloatingHearts();
  } else {
    game.innerHTML = "<h2>Our friendship still means the world to me, I hope u know that.</h2>";
  }
}

// --- FLOATING EMOJIS BEFORE CONFESSION ---
function preConfessionFloating() {
  if (confessionMade) return;
  const emoji = document.createElement("div");
  emoji.className = "emoji-pre";
  emoji.innerHTML = "𒉭";
  emoji.style.left = Math.random() * 100 + "vw";
  emoji.style.bottom = "0px";
  emoji.style.fontSize = (20 + Math.random()*15) + "px";
  document.body.appendChild(emoji);
  setTimeout(() => emoji.remove(), 5000);
}

// --- FLOATING HEARTS AFTER CONFESSION ---
function createFloatingHearts() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "0px";
  heart.style.fontSize = (20 + Math.random()*20) + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}

// Continuous floating based on state
setInterval(() => {
  if (!confessionMade) preConfessionFloating();
  else createFloatingHearts();
}, 500);

// --- START GAME ---
showStep();


