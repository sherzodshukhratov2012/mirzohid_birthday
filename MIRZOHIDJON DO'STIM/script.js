
const form = document.getElementById("birthdayForm");

let eventDate = null;
let countdownTimer = null;
let photoURL = null;

// GOLD PARTICLES
function createParticles() {
    const container = document.getElementById("particles");

    for (let i = 0; i < 35; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";
        particle.textContent = "✦";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 5 + "s";
        particle.style.fontSize = (8 + Math.random() * 12) + "px";

        container.appendChild(particle);
    }
}

createParticles();


// URL ORQALI KELGAN TAKLIFNOMA
function getSharedData() {
    const params = new URLSearchParams(location.search);

    if (!params.has("person")) return null;

    return {
        person: params.get("person") || "Mirzohid",
        guest: params.get("guest") || "",
        date: params.get("date") || "",
        time: params.get("time") || "",
        location: params.get("location") || "",
        wish: params.get("wish") || ""
    };
}

const sharedData = getSharedData();


// OPENING
function openInvitation() {
    document.getElementById("opening").classList.add("hidden");
    document.getElementById("main").classList.remove("hidden");

    if (sharedData) {
        showInvitation(sharedData);
    }
}


// FORM
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const data = {
        person: document.getElementById("person").value.trim(),
        guest: document.getElementById("guest").value.trim(),
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        location: document.getElementById("location").value.trim(),
        wish: document.getElementById("wish").value.trim()
    };

    if (!data.person || !data.date || !data.time || !data.location) {
        alert("Barcha kerakli maydonlarni to'ldiring!");
        return;
    }

    showInvitation(data);
});


// INVITATION DISPLAY
function showInvitation(data) {
    document.getElementById("formCard").classList.add("hidden");
    document.getElementById("invite").classList.remove("hidden");

    document.getElementById("showPerson").textContent =
        data.person.toUpperCase();

    document.getElementById("guestGreeting").textContent =
        data.guest ? `Dear ${data.guest}` : "Dear Guest";

    document.getElementById("showDate").textContent =
        new Date(data.date + "T12:00:00").toLocaleDateString("uz-UZ", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    document.getElementById("showTime").textContent = data.time;

    document.getElementById("showLocation").textContent =
        data.location;

    document.getElementById("showWish").textContent =
        data.wish || "May your life be filled with happiness, success and unforgettable moments!";

    eventDate = new Date(`${data.date}T${data.time}:00`);

    startCountdown();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// COUNTDOWN
function startCountdown() {
    clearInterval(countdownTimer);

    function updateCountdown() {
        const now = new Date();
        let difference = eventDate - now;

        if (difference <= 0) {
            ["days", "hours", "minutes", "seconds"].forEach(id => {
                document.getElementById(id).textContent = "00";
            });

            if (difference < 0) {
                document.getElementById("rsvpMessage").textContent =
                    "The celebration time has arrived!";
            }

            clearInterval(countdownTimer);
            return;
        }

        const days = Math.floor(difference / 86400000);
        const hours = Math.floor(difference / 3600000) % 24;
        const minutes = Math.floor(difference / 60000) % 60;
        const seconds = Math.floor(difference / 1000) % 60;

        document.getElementById("days").textContent =
            String(days).padStart(2, "0");

        document.getElementById("hours").textContent =
            String(hours).padStart(2, "0");

        document.getElementById("minutes").textContent =
            String(minutes).padStart(2, "0");

        document.getElementById("seconds").textContent =
            String(seconds).padStart(2, "0");
    }

    updateCountdown();
    countdownTimer = setInterval(updateCountdown, 1000);
}


// VOICE GREETING
function playGreeting() {
    if (!("speechSynthesis" in window)) {
        alert("Brauzeringiz ovozli tabrikni qo'llab-quvvatlamaydi.");
        return;
    }

    speechSynthesis.cancel();

    const person =
        document.getElementById("showPerson").textContent;

    const text = `${person}, seni tabriklayman!
    Tug'ilgan kuning muborak bo'lsin!
    Senga mustahkam sog'liq, ulkan omad,
    baxt va muvaffaqiyat tilayman!
    Har doim maqsadlaring sari intil!
    Bayraming muborak!`;

    const voice = new SpeechSynthesisUtterance(text);

    voice.lang = "uz-UZ";
    voice.rate = 0.85;
    voice.pitch = 1;
    voice.volume = 1;

    speechSynthesis.speak(voice);
}


// GIFT SURPRISE
function openGift() {
    const message = document.getElementById("giftMessage");
    const button = document.getElementById("giftButton");

    message.classList.remove("hidden");
    button.textContent = "✨";
    button.disabled = true;

    celebrate();
}


// GOLD CONFETTI
function celebrate() {
    const symbols = ["✦", "★", "⚡", "✨", "🎉"];

    for (let i = 0; i < 45; i++) {
        const item = document.createElement("span");

        item.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        item.style.position = "fixed";
        item.style.left = Math.random() * 100 + "vw";
        item.style.top = "-30px";
        item.style.zIndex = "9999";
        item.style.pointerEvents = "none";
        item.style.fontSize = "20px";

        document.body.appendChild(item);

        const duration = 2000 + Math.random() * 2000;

        item.animate([
            { transform: "translateY(0) rotate(0)", opacity: 1 },
            { transform: "translateY(110vh) rotate(720deg)", opacity: 0 }
        ], {
            duration: duration,
            easing: "ease-in"
        });

        setTimeout(() => item.remove(), duration);
    }
}


// PHOTO UPLOAD
document.getElementById("photoInput").addEventListener("change", function(e) {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Faqat rasm faylini tanlang!");
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Rasm hajmi 5 MB dan oshmasin!");
        return;
    }

    if (photoURL) URL.revokeObjectURL(photoURL);

    photoURL = URL.createObjectURL(file);

    const preview = document.getElementById("preview");

    preview.src = photoURL;
    preview.classList.remove("hidden");
});


// RSVP
function confirmAttendance(answer) {
    const message = document.getElementById("rsvpMessage");

    if (answer === "YES") {
        message.textContent =
            "Thank you! We look forward to seeing you! ✦";
    } else {
        message.textContent =
            "Thank you for letting us know!";
    }
}


// SHARE INVITATION
async function shareInvitation() {
    const data = {
        person: document.getElementById("showPerson").textContent,
        guest: sharedData?.guest || document.getElementById("guest").value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        location: document.getElementById("showLocation").textContent,
        wish: document.getElementById("showWish").textContent
    };

    const params = new URLSearchParams(data);

    const link = location.origin + location.pathname + "?" + params.toString();

    try {
        await navigator.clipboard.writeText(link);
        alert("Taklifnoma havolasi nusxalandi!");
    } catch {
        prompt("Havolani nusxalang:", link);
    }
}
