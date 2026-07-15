const startBtn = document.getElementById("startBtn");
const welcome = document.getElementById("welcome");
const gallery = document.getElementById("gallery");
const music = document.getElementById("music");

const cards = document.querySelectorAll(".photoCard");

// ❤️ Sürprizi Aç
startBtn.addEventListener("click", () => {

    // Müziği başlat
    music.play().catch(() => {
        console.log("Müzik başlatılamadı.");
    });

    // Açılışı gizle
    welcome.style.opacity = "0";

    setTimeout(() => {

        welcome.style.display = "none";

        gallery.style.display = "block";

        // Kartları sırayla göster
        cards.forEach((card, index) => {

            setTimeout(() => {

                card.classList.add("show");

            }, index * 180);

        });

    }, 600);

});

// Scroll animasyonu
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

cards.forEach(card => observer.observe(card));
// ❤️ Hareket Eden Kalpler

const hearts = document.getElementById("hearts");

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    const icons = ["❤️","💕","💖","💗","💞"];

    heart.innerHTML = icons[Math.floor(Math.random()*icons.length)];

    heart.style.left = Math.random()*100 + "%";

    heart.style.fontSize = (18 + Math.random()*18) + "px";

    heart.style.animationDuration = (6 + Math.random()*5) + "s";

    hearts.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },11000);

}

setInterval(createHeart,500);

// 💌 Zarf

envelope.addEventListener("click", () => {

    envelope.classList.add("open");

    setTimeout(() => {

        envelope.style.display = "none";

    }, 800);

});