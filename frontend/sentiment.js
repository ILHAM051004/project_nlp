const wisataData = [
  {
    nama: "Pantai Kuta",
    lokasi: "Bali",
    rating: 4.8,
    skor: 92,
    sentimen: "Positif",
    keywords: ["pantai", "bersih", "sunset", "indah", "ramai"],
  },
  {
    nama: "Tanah Lot",
    lokasi: "Bali",
    rating: 4.8,
    skor: 90,
    sentimen: "Positif",
    keywords: ["pura", "laut", "sunset", "bagus", "ikon"],
  },
  {
    nama: "Ubud",
    lokasi: "Bali",
    rating: 4.7,
    skor: 88,
    sentimen: "Positif",
    keywords: ["alam", "sawah", "tenang", "budaya", "asri"],
  },
  {
    nama: "Danau Toba",
    lokasi: "Sumatera Utara",
    rating: 4.9,
    skor: 95,
    sentimen: "Positif",
    keywords: ["danau", "luas", "indah", "sejuk", "pemandangan"],
  },
  {
    nama: "Jam Gadang",
    lokasi: "Sumatera Barat",
    rating: 4.7,
    skor: 84,
    sentimen: "Positif",
    keywords: ["kuliner", "foto", "ramai", "malam", "pusat kota"],
  },
  {
    nama: "Tesso Nilo",
    lokasi: "Riau",
    rating: 4.6,
    skor: 83,
    sentimen: "Netral",
    keywords: ["hutan", "gajah", "alam", "luas", "konservasi"],
  },
  {
    nama: "Air Terjun Batang Kapas",
    lokasi: "Riau",
    rating: 4.5,
    skor: 79,
    sentimen: "Netral",
    keywords: ["air", "dingin", "jernih", "alam", "sepi"],
  },
  {
    nama: "Museum Tsunami",
    lokasi: "Aceh",
    rating: 4.8,
    skor: 94,
    sentimen: "Positif",
    keywords: ["edukasi", "sejarah", "rapi", "bersih", "haru"],
  },
  {
    nama: "Masjid Raya Baiturrahman",
    lokasi: "Aceh",
    rating: 4.9,
    skor: 96,
    sentimen: "Positif",
    keywords: ["megah", "bersih", "religi", "indah", "ikon"],
  },
  {
    nama: "Pantai Parangtritis",
    lokasi: "Yogyakarta",
    rating: 4.2,
    skor: 58,
    sentimen: "Negatif",
    keywords: ["ramai", "macet", "parkir", "pedagang", "ombak"],
  },
];

const container = document.getElementById("cardContainer");
const resultTitle = document.getElementById("resultTitle");

function getBadge(sentimen) {
  if (sentimen === "Positif") {
    return "badge positive";
  }

  if (sentimen === "Netral") {
    return "badge neutral";
  }

  return "badge negative";
}

function renderCard(data) {
  container.innerHTML = "";

  if (data.length === 0) {
    container.innerHTML = `
            <h3 style="
                grid-column:1/-1;
                text-align:center;
                color:#64748b;
                margin-top:80px;
            ">
                Tidak ada destinasi ditemukan.
            </h3>
        `;

    return;
  }

  data.forEach((item) => {
    const keywordHTML = item.keywords
      .map((keyword) => `<span class="keyword">${keyword}</span>`)
      .join("");

    container.innerHTML += `

        <div class="card">

            <h2>${item.nama}</h2>

            <div class="location">
                📍 ${item.lokasi}
            </div>

            <div class="rating">
                ⭐ ${item.rating}
            </div>

            <div class="info-row">

                <span class="label">
                    Sentimen
                </span>

                <span class="${getBadge(item.sentimen)}">
                    ${item.sentimen}
                </span>

            </div>

            <div class="info-row">

                <span class="label">
                    Skor Sentimen
                </span>

                <span class="value">
                    ${item.skor}%
                </span>

            </div>

            <div class="keyword-title">

                Kata yang sering muncul

            </div>

            <div class="keyword-box">

                ${keywordHTML}

            </div>

            <button class="detail-btn">

                Lihat Detail

            </button>

        </div>

        `;
  });
}

function searchWisata() {
  const keyword = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();

  if (keyword === "") {
    resultTitle.innerHTML = `Menampilkan seluruh destinasi wisata`;

    renderCard(wisataData);

    return;
  }

  const hasil = wisataData.filter(
    (item) =>
      item.nama.toLowerCase().includes(keyword) ||
      item.lokasi.toLowerCase().includes(keyword),
  );

  resultTitle.innerHTML = `Menampilkan ${hasil.length} destinasi untuk "<b>${keyword}</b>"`;

  renderCard(hasil);
}

document
  .getElementById("searchInput")
  .addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      searchWisata();
    }
  });

renderCard(wisataData);
