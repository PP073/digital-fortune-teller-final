// ====================================
// DIGITAL FORTUNE TELLER
// ====================================

// HTML elements

const starsContainer = document.getElementById("stars");
const questionInput = document.getElementById("question");
const categorySelect = document.getElementById("category");

const revealButton = document.getElementById("reveal-btn");
const resetButton = document.getElementById("reset-btn");
const copyButton = document.getElementById("copy-btn");
const historyButton = document.getElementById("history-btn");
const clearHistoryButton = document.getElementById("clear-history");

const crystalBall = document.getElementById("crystal-ball");

const fortuneCard = document.getElementById("fortune-card");
const fortuneTitle = document.getElementById("fortune-title");
const cardSymbol = document.getElementById("card-symbol");
const questionEcho = document.getElementById("question-echo");
const fortuneMessage = document.getElementById("fortune-message");

const historyPanel = document.getElementById("history-panel");
const historyList = document.getElementById("history-list");

// ====================================
// BACKGROUND STARS
// ====================================

function createStars() {
  for (let i = 0; i < 70; i++) {
    const star = document.createElement("span");

    star.classList.add("star");

    if (Math.random() > 0.8) {
      star.classList.add("large");
    }

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 4 + "s";
    star.style.animationDuration =
      (2 + Math.random() * 3) + "s";

    starsContainer.appendChild(star);
  }
}

createStars();

// ====================================
// WRITING MACHINE DATA
// ====================================

// Each topic has keywords and possible text fragments.

const topics = {
  exams: {
    category: "school",
    subject: "your upcoming exams",

    keywords: [
      "final", "finals", "exam", "exams",
      "test", "tests", "quiz", "midterm",
      "study", "studying"
    ],

    predictions: [
      "your preparation may surprise you when the moment arrives.",
      "the results may be better than you expect.",
      "a last-minute realization could make all the difference.",
      "your biggest challenge may be trusting what you know.",
      "a little extra preparation could change your outcome.",
      "the answer may come when you least expect it."
    ]
  },

  grades: {
    category: "school",
    subject: "your academic future",

    keywords: [
      "grade", "grades", "gpa", "semester",
      "class", "graduate", "graduation"
    ],

    predictions: [
      "your hard work may finally receive recognition.",
      "a small change could make a big difference.",
      "an unexpected improvement may be approaching.",
      "something difficult now may become easier soon.",
      "your next accomplishment may be closer than you think."
    ]
  },

  love: {
    category: "love",
    subject: "your love life",

    keywords: [
      "love", "crush", "relationship",
      "boyfriend", "girlfriend", "dating",
      "date", "romance", "kiss", "marry",
      "married", "ex"
    ],

    predictions: [
      "someone may reveal feelings you did not expect.",
      "an honest conversation could change everything.",
      "a familiar person may begin to see you differently.",
      "a connection from your past may return unexpectedly.",
      "someone's actions may reveal more than their words.",
      "the answer may depend on who makes the first move."
    ]
  },

  career: {
    category: "career",
    subject: "your career",

    keywords: [
      "job", "jobs", "career", "internship",
      "interview", "promotion", "work",
      "hired", "company", "offer"
    ],

    predictions: [
      "an opportunity may appear through someone you know.",
      "a small risk could lead to something rewarding.",
      "someone may recognize your hidden potential.",
      "an unexpected opportunity could change your direction.",
      "your creativity may help you stand out.",
      "a rejection could redirect you toward something better."
    ]
  },

  friends: {
    category: "general",
    subject: "your friendships",

    keywords: [
      "friend", "friends", "friendship",
      "bestie", "bff"
    ],

    predictions: [
      "an unexpected conversation may bring you closer.",
      "a friendship could change in a surprising way.",
      "someone from your past may reach out.",
      "a new friendship may begin somewhere unexpected.",
      "someone may need your support more than you realize."
    ]
  },

  money: {
    category: "general",
    subject: "your financial future",

    keywords: [
      "money", "rich", "wealth", "lottery",
      "financial", "savings", "income"
    ],

    predictions: [
      "a small decision could have a lasting impact.",
      "an unexpected expense may change your plans.",
      "patience may be more valuable than taking a risk.",
      "a new opportunity could improve your situation.",
      "what seems valuable today may change tomorrow."
    ]
  }
};

// Used when no specific keywords are recognized.

const generalPredictions = {
  general: [
    "an unexpected change may open a new door.",
    "something you overlooked could become important.",
    "a surprising conversation may change your perspective.",
    "your next chapter may begin somewhere unexpected.",
    "an old opportunity may return in a new form."
  ],

  love: [
    "someone may be thinking about you.",
    "an honest moment could reveal hidden feelings.",
    "a surprising connection may be approaching.",
    "your heart may face an unexpected choice."
  ],

  school: [
    "your effort may pay off in an unexpected way.",
    "a difficult challenge may become an accomplishment.",
    "you may discover a strength you did not know you had.",
    "a new opportunity to learn could appear soon."
  ],

  career: [
    "a new opportunity may be approaching.",
    "someone may recognize your abilities.",
    "an unexpected connection could influence your plans.",
    "a new direction may lead somewhere exciting."
  ]
};

// Opening phrases

const openings = [
  "The stars have spoken.",
  "The crystal ball reveals a possibility.",
  "The universe has a message for you.",
  "A mysterious shift is approaching.",
  "The stars are beginning to align.",
  "The future holds an interesting possibility."
];

// Yes/no question openings

const yesNoOpenings = [
  "The signs lean toward yes.",
  "The stars suggest caution.",
  "The answer is not as simple as yes or no.",
  "A positive outcome is possible.",
  "The future remains undecided.",
  "The crystal ball sees potential, but no guarantees."
];

// Ending phrases

const endings = [
  "Trust your instincts, but remember the choice is yours.",
  "Only time will reveal the full story.",
  "Sometimes the smallest choices change everything.",
  "Your future is still yours to shape.",
  "The stars offer possibilities, not guarantees.",
  "What happens next may depend on what you do today."
];

// Fortune card appearances

const cardStyles = [
  {
    title: "The Hidden Truth",
    symbol: "☾"
  },
  {
    title: "The Turning Point",
    symbol: "✦"
  },
  {
    title: "The Silver Path",
    symbol: "☼"
  },
  {
    title: "The Quiet Sign",
    symbol: "✧"
  },
  {
    title: "The Open Door",
    symbol: "❂"
  },
  {
    title: "The Celestial Message",
    symbol: "✴"
  }
];

// Loading messages

const loadingMessages = [
  "Consulting the stars...",
  "Searching the universe...",
  "Reading your destiny...",
  "Your fortune is taking shape..."
];

// ====================================
// VARIABLES
// ====================================

let fortuneHistory = [];
let currentFortune = "";
let previousFortune = "";
let isRevealing = false;

// ====================================
// HELPER FUNCTIONS
// ====================================

// Choose a random entry from an array.

function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

// Detect yes/no questions.

function isYesNoQuestion(question) {
  return /^(will|can|could|should|do|does|did|is|are|am|would|has|have)\b/i
    .test(question.trim());
}

// Find matching topics based on keywords.

function detectTopic(question, selectedCategory) {
  const words = question.toLowerCase().match(/[a-z]+/g) || [];

  const matches = Object.keys(topics).filter(key => {
    return topics[key].keywords.some(word =>
      words.includes(word)
    );
  });

  if (matches.length === 0) {
    return null;
  }

  // Prefer matches related to the chosen category.

  const preferred = matches.find(key =>
    topics[key].category === selectedCategory
  );

  return preferred || matches[0];
}

// Capitalize the first letter.

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// ====================================
// GENERATE THE WRITTEN FORTUNE
// ====================================

function buildFortune(question, category) {
  const topicKey = detectTopic(question, category);

  const opening = randomItem(
    isYesNoQuestion(question)
      ? yesNoOpenings
      : openings
  );

  const ending = randomItem(endings);

  let middle;

  if (topicKey) {
    const topic = topics[topicKey];

    const prediction = randomItem(topic.predictions);

    middle = "Regarding " + topic.subject + ", " + prediction;
  } else {
    middle = randomItem(generalPredictions[category]);
  }

  const fortune =
    opening + " " +
    capitalize(middle) + " " +
    ending;

  return fortune;
}

// Avoid showing the same full fortune twice in a row.

function createUniqueFortune(question, category) {
  let fortune = buildFortune(question, category);

  let attempts = 0;

  while (fortune === previousFortune && attempts < 10) {
    fortune = buildFortune(question, category);
    attempts++;
  }

  previousFortune = fortune;

  return fortune;
}

// ====================================
// REVEAL THE FORTUNE
// ====================================

async function generateFortune() {
  if (isRevealing) return;

  const question = questionInput.value.trim();
  const category = categorySelect.value;

  if (question === "") {
    questionInput.focus();
    questionInput.placeholder =
      "Please ask a question first...";
    return;
  }

  isRevealing = true;

  revealButton.disabled = true;
  revealButton.textContent = "Reading Your Destiny...";

  copyButton.hidden = true;

  // Animate crystal ball.

  crystalBall.classList.remove("flash");
  crystalBall.classList.add("predicting");

  // Set up card.

  const card = randomItem(cardStyles);

  fortuneTitle.textContent = card.title;
  cardSymbol.textContent = card.symbol;
  questionEcho.textContent = question;

  fortuneCard.hidden = false;
  fortuneCard.classList.remove("revealed");

  fortuneMessage.classList.add("loading-text");

  // Dramatic loading sequence.

  for (const message of loadingMessages) {
    fortuneMessage.textContent = message;

    await new Promise(resolve =>
      setTimeout(resolve, 400)
    );
  }

  // Generate the prediction.

  const fortune = createUniqueFortune(question, category);

  currentFortune = fortune;

  // Display the fortune.

  fortuneMessage.classList.remove("loading-text");
  fortuneMessage.textContent = fortune;

  crystalBall.classList.remove("predicting");
  crystalBall.classList.add("flash");

  void fortuneCard.offsetWidth;
  fortuneCard.classList.add("revealed");

  // Store in history.

  fortuneHistory.unshift({
    question: question,
    category: category,
    title: card.title,
    fortune: fortune
  });

  // Keep only the last 10 fortunes.

  fortuneHistory = fortuneHistory.slice(0, 10);

  updateHistory();

  // Show copy button.

  copyButton.hidden = false;

  revealButton.disabled = false;
  revealButton.textContent = "✦ Reveal My Fortune ✦";

  isRevealing = false;

  setTimeout(() => {
    crystalBall.classList.remove("flash");
  }, 900);
}

// ====================================
// RESET
// ====================================

function resetFortune() {
  if (isRevealing) return;

  questionInput.value = "";
  questionInput.placeholder = "Will I pass my finals?";

  categorySelect.value = "general";

  fortuneCard.hidden = true;
  fortuneCard.classList.remove("revealed");

  fortuneMessage.textContent = "";
  fortuneMessage.classList.remove("loading-text");

  copyButton.hidden = true;

  crystalBall.classList.remove("predicting", "flash");

  questionInput.focus();
}

// ====================================
// COPY FORTUNE
// ====================================

async function copyFortune() {
  if (!currentFortune) return;

  const copyText =
    "🔮 Digital Fortune Teller\n\n" +
    "Question: " + questionEcho.textContent + "\n\n" +
    currentFortune;

  try {
    await navigator.clipboard.writeText(copyText);

    copyButton.textContent = "✓ Copied!";

    setTimeout(() => {
      copyButton.textContent = "✦ Copy Fortune";
    }, 1500);

  } catch (error) {
    copyButton.textContent = "Copy unavailable";
  }
}

// ====================================
// FORTUNE HISTORY
// ====================================

function updateHistory() {
  historyList.replaceChildren();

  if (fortuneHistory.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "No fortunes revealed yet.";

    historyList.appendChild(empty);
    return;
  }

  fortuneHistory.forEach(entry => {
    const item = document.createElement("article");
    item.className = "history-item";

    const category = document.createElement("small");
    category.textContent = entry.category.toUpperCase();

    const title = document.createElement("strong");
    title.textContent = entry.title;

    const question = document.createElement("p");
    question.textContent = "Question: " + entry.question;

    const fortune = document.createElement("p");
    fortune.textContent = entry.fortune;

    item.append(category, title, question, fortune);

    historyList.appendChild(item);
  });
}

// Toggle history.

function toggleHistory() {
  historyPanel.hidden = !historyPanel.hidden;

  historyButton.textContent = historyPanel.hidden
    ? "◷ View History"
    : "◷ Hide History";

  historyButton.setAttribute(
    "aria-expanded",
    String(!historyPanel.hidden)
  );
}

// Clear history.

function clearHistory() {
  fortuneHistory = [];
  updateHistory();
}

// ====================================
// BUTTON EVENTS
// ====================================

revealButton.addEventListener("click", generateFortune);

resetButton.addEventListener("click", resetFortune);

copyButton.addEventListener("click", copyFortune);

historyButton.addEventListener("click", toggleHistory);

clearHistoryButton.addEventListener("click", clearHistory);

// Press Enter to generate a fortune.

questionInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    generateFortune();
  }
});

// Show empty history state initially.

updateHistory();
