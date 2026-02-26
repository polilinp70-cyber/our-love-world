// ACCESS CONTROL
function checkAccess() {
    let name = document.getElementById("accessName").value.trim().toLowerCase();

    if (name.startsWith("p") || name === "jeffery" || name === "jeff") {
        document.getElementById("gate").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
    } else {
        document.getElementById("errorMsg").innerText =
        "Hmm… that doesn’t sound like the man who loves you endlessly 😌 Try again, babe.";
    }
}

// RELATIONSHIP TIMER
const startDate = new Date("December 29, 2025 00:00:00");

function updateTimer() {
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    document.getElementById("timer").innerText =
    `Babe, we've been in love for ${days} days, ${hours} hours, and ${minutes} minutes 💞`;
}

setInterval(updateTimer, 1000);

// QUIZ SYSTEM
const questions = [
    "When did we start dating?",
    "Last time we kissed 🌚",
    "Last time we hugged 🌚",
    "My favorite emoji when chatting with you?",
    "My birthday 🎉💛"
];

let currentQuestion = 0;

document.getElementById("quizBox").innerText = questions[currentQuestion];

function checkAnswer() {
    let answer = document.getElementById("quizInput").value.toLowerCase();
    let response = "";

    if (currentQuestion === 0 && answer.includes("december") && answer.includes("29")) {
        response = "Of course you remember, babe 🥹💖";
    }
    else if (currentQuestion === 1 && (answer.includes("february 24") || answer.includes("tuesday"))) {
        response = "Hehe you remember our moments 🌚💕";
    }
    else if (currentQuestion === 2 && (answer.includes("february 24") || answer.includes("tuesday"))) {
        response = "My memory queen 😌💘";
    }
    else if (currentQuestion === 3 && answer.includes("🌚")) {
        response = "You know me too well babe 😭💗";
    }
    else if (currentQuestion === 4 && answer.includes("september 25")) {
        response = "That’s my girl 🎉💛";
    }
    else {
        response = "Not quite right my love, but I still adore you 😌💞";
    }

    document.getElementById("quizResponse").innerText = response;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        document.getElementById("quizBox").innerText = questions[currentQuestion];
        document.getElementById("quizInput").value = "";
    } else {
        document.getElementById("quizBox").innerText = "You completed our love quiz 💖";
        document.getElementById("quizInput").style.display = "none";
    }
}

// LETTERS
const letters = [
`Dear Mave,

I know I hurt you, and that thought honestly hurts me more than anything.
You mean so much to me, and I never want to be the reason your heart feels heavy.

I love you deeply, babe. Always. 💕`,

`Dear Mave,

I love your smile.
I love your laugh.
I love how you act tough but still want cuddles.
Being with you feels like home 💖`,

`Dear Mave,

I choose you.
On good days.
On hard days.
On days we disagree.
I still choose you 💘`,

`Dear Mave,

I don’t just see today with you.
I see more memories.
More kisses.
More hugs.
More us 🌈💕`,

`Dear Mave,

If you’re ever doubting my love,
please remember this:
You are my peace.
You are my happiness.
You are my forever 💗`,


`Babe hope i tried 🌚`
];


const letterContainer = document.getElementById("letters");

letters.forEach(letter => {
    const div = document.createElement("div");
    div.innerText = letter;
    letterContainer.appendChild(div);
});