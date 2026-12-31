function startMemories() {
    document.getElementById("memories").scrollIntoView({
        behavior: "smooth"
    });
}

function changeLanguage(language) {

    const t = {

        en: {
            title: "If You Are Seeing This,",
            subtitle: "You Mean A Lot To Me ❤️",
            description: "Maybe I don't say it often, but having you in my life means a lot. Thank you for being part of my story.",
            questions: "Tell Me About Us",
            questionDescription: "I would love to hear your memories ❤️",
            labels: [
                "What's your name?",
                "When did you first meet me?",
                "If time went back, would you choose to know me again?",
                "What's your favorite memory with me?",
                "Anything you want to tell me?"
            ],
            namePlaceholder: "Enter your name...",
            meetingPlaceholder: "Tell me when...",
            memoryPlaceholder: "Tell me your favorite moment...",
            messagePlaceholder: "Write me something...",
            choose: "Choose your answer",
            options: [
                "Of course! ❤️",
                "Definitely, without hesitation!",
                "Maybe 😂"
            ],
            send: "Send My Answers ❤️",
            start: "Share Your Memories ❤️"
        },

        ar: {
            title: "إذا كنت تشاهد هذا الموقع،",
            subtitle: "فأنت تعني لي الكثير ❤️",
            description: "ربما لا أقول ذلك كثيراً، لكن وجودك في حياتي يعني لي الكثير. شكراً لأنك جزء من قصتي.",
            questions: "أخبرني عن صداقتنا",
            questionDescription: "أحب أن أسمع ذكرياتك معي ❤️",
            labels: [
                "ما اسمك؟",
                "متى تعرفت علي لأول مرة؟",
                "لو عاد الزمن، هل ستختار أن تتعرف علي مرة أخرى؟",
                "ما أجمل موقف تتذكره معي؟",
                "هل هناك شيء تريد أن تخبرني به؟"
            ],
            namePlaceholder: "اكتب اسمك هنا...",
            meetingPlaceholder: "أخبرني متى...",
            memoryPlaceholder: "احكِ لي أجمل ذكرى...",
            messagePlaceholder: "اكتب لي شيئاً...",
            choose: "اختر إجابتك",
            options: [
                "بالتأكيد! ❤️",
                "نعم، دون تردد!",
                "ربما 😂"
            ],
            send: "أرسل إجاباتك ❤️",
            start: "شارك ذكرياتك ❤️"
        }
    };

    const data = t[language];

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    document.querySelector(".content h1").innerHTML =
        `${data.title}<span>${data.subtitle}</span>`;

    document.querySelector(".description").textContent = data.description;

    document.querySelector(".memories h2").textContent = data.questions;

    document.querySelector(".memories > p").textContent =
        data.questionDescription;

    document.querySelectorAll("form label").forEach((label, i) => {
        label.textContent = data.labels[i];
    });

    const inputs = document.querySelectorAll("form input[type='text']");
    inputs[0].placeholder = data.namePlaceholder;
    inputs[1].placeholder = data.meetingPlaceholder;

    const textareas = document.querySelectorAll("form textarea");
    textareas[0].placeholder = data.memoryPlaceholder;
    textareas[1].placeholder = data.messagePlaceholder;

    const select = document.querySelector("form select");

    select.innerHTML = `
        <option value="">${data.choose}</option>
        ${data.options.map(option =>
            `<option value="${option}">${option}</option>`
        ).join("")}
    `;

    document.querySelector("form button").textContent = data.send;

    document.querySelector(".content button").textContent = data.start;
}

// Floating hearts
function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 800);