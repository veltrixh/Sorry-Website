
const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");
const prompts = [
  {
    question: "Suno naa!!",
    image: "images/cute.gif",
    alt: "Cute animated illustration",
    yes: "Bolo",
    no: "No",
  },
  {
    question: "I'm SORRY",
    image: "images/sorry.png",
    alt: "Sorry illustration",
    yes: "Accha thik hai",
    no: "No",
  },
  {
    question: "Soch lo acche se!",
    image: "images/download.gif",
    alt: "Animated character asking you to reconsider",
    yes: "Accha thik hai",
    no: "Nahi Sochna",
  },
  {
    question: "Ak baar ar soch lo",
    image: "images/sadlife.gif",
    alt: "Sad animated character",
    yes: "Chalo maan gai",
    no: "Final no",
  },
  {
    question: "Manja nah! kitna bhav khayegi",
    image: "images/run.gif",
    alt: "Animated character running away",
    yes: "No",
    no: "Yes",
  },
  {
    question: "Hehehe, I knew it!",
    image: "images/love.gif",
    alt: "Happy animated character",
  },
];

let promptIndex = 0;

function renderPrompt() {
  const prompt = prompts[promptIndex];
  const finished = promptIndex === prompts.length - 1;

  question.textContent = prompt.question;
  gif.src = prompt.image;
  gif.alt = prompt.alt;
  yesBtn.hidden = finished;
  noBtn.hidden = finished;

  if (!finished) {
    yesBtn.textContent = prompt.yes;
    noBtn.textContent = prompt.no;
  }
}

function accept() {
  promptIndex = prompts.length - 1;
  renderPrompt();
}

function reconsider() {
  promptIndex = promptIndex === 0 ? 2 : promptIndex + 1;
  renderPrompt();
}

function moveYesButton() {
  const margin = 16;
  const maxLeft = Math.max(margin, window.innerWidth - yesBtn.offsetWidth - margin);
  const maxTop = Math.max(margin, window.innerHeight - yesBtn.offsetHeight - margin);

  yesBtn.style.position = "fixed";
  yesBtn.style.left = `${margin + Math.random() * (maxLeft - margin)}px`;
  yesBtn.style.top = `${margin + Math.random() * (maxTop - margin)}px`;
}

yesBtn.addEventListener("click", () => {
  if (promptIndex === prompts.length - 2) {
    moveYesButton();
    return;
  }

  if (promptIndex === 0) {
    promptIndex = 1;
    renderPrompt();
    return;
  }

  accept();
});

noBtn.addEventListener("click", () => {
  if (promptIndex === prompts.length - 2) {
    accept();
    return;
  }

  reconsider();
});

yesBtn.addEventListener("pointerenter", () => {
  if (promptIndex === prompts.length - 2) {
    moveYesButton();
  }
});

renderPrompt();




