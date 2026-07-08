const responses = {

    riau: `
        <div class="bot-msg">

            <strong>NusaGuide</strong>

            <br><br>

            🌲 <b>Rekomendasi Wisata di Riau</b>

            <br><br>
            

            1. Taman Nasional Tesso Nilo
            <br>
            ⭐ 4.8 | 😊 Positif 92%

            <br><br>

            2. Air Terjun Batang Kapas
            <br>
            ⭐ 4.7 | 😊 Positif 89%

            <br><br>

            3. Danau Raja
            <br>
            ⭐ 4.6 | 😊 Positif 87%

        </div>
    `,

    bali: `
        <div class="bot-msg">

            <strong>NusaGuide</strong>

            <br><br>

            🏖️ <b>Pantai Terbaik di Bali</b>

            <br><br>

            1. Pantai Kuta
            <br>
            ⭐ 4.9 | 😊 Positif 93%

            <br><br>

            2. Tanah Lot
            <br>
            ⭐ 4.8 | 😊 Positif 91%

            <br><br>

            3. Ubud
            <br>
            ⭐ 4.8 | 😊 Positif 90%

        </div>
    `,

    aceh: `
        <div class="bot-msg">

            <strong>NusaGuide</strong>

            <br><br>

            🕌 <b>Wisata Religi Aceh</b>

            <br><br>

            1. Masjid Raya Baiturrahman
            <br>
            ⭐ 4.9 | 😊 Positif 95%

            <br><br>

            2. Museum Tsunami Aceh
            <br>
            ⭐ 4.8 | 😊 Positif 92%

        </div>
    `
};

function sendMessage() {

    const input = document.getElementById("message");
    const hero = document.getElementById("hero");
    const chatBox = document.getElementById("chatBox");

    const text = input.value.trim();

    if (!text) return;

    hero.style.display = "none";

    chatBox.innerHTML += `
<div class="user">
    <div class="user-msg">
        ${text}
    </div>
</div>
`;

    input.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;

    setTimeout(() => {

        let response = `
            <div class="bot-msg">
                <strong>NusaGuide</strong>
                <br><br>
                Maaf, saya belum menemukan rekomendasi yang sesuai.
            </div>
        `;

        const lower = text.toLowerCase();

        if (lower.includes("riau"))
            response = responses.riau;

        if (lower.includes("bali"))
            response = responses.bali;

        if (lower.includes("aceh"))
            response = responses.aceh;

        chatBox.innerHTML += `
            <div class="bot">
                ${response}
            </div>
        `;

        chatBox.scrollTop = chatBox.scrollHeight;

    }, 1000);
}

document
    .getElementById("message")
    .addEventListener("keydown", function (e) {

        if (e.key === "Enter") {
            sendMessage();
        }

    });

document
    .querySelectorAll(".quick-prompt button")
    .forEach(btn => {

        btn.addEventListener("click", () => {

            document.getElementById("message").value =
                btn.innerText;

            sendMessage();

        });

    });