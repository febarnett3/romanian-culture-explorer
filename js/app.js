// 🇷🇴 Topic Data
const topics = {
  cities: [
    "Arad",
    "Oradea",
    "Deva",
    "Hunedoara",
    "Bucharest",
    "Sibiu",
    "Brașov",
    "Craiova",
    "Baia Mare",
    "Constanța",
    "Bacău",
    "Galați",
    "Pitești",
    "Ploiești",
    "Timișoara",
    "Bușteni",
    "Sighișoara",
    "Râșnov",
  ],
  foods: [
    "Sarmale",
    "Mămăligă",
    "Piftie",
    "Drob",
    "Papanași",
    "Ciorbă de burtă",
    "Mici",
    "Tochitură",
    "Zacuscă",
    "Salată de vinete",
    "Mucenici",
    "Cozonac",
  ],
  castles: [
    "Castelul Corvinilor",
    "Castelul Peleș",
    "Castelul Bran",
    "Castelul Cantacuzino din Bușteni",
    "Ansamblul castelului Károlyi din Carei",
    "Castelul Sturdza de la Miclăușeni",
    "Cetatea Șoimoș",
    "Cetatea Alba Carolina",
    "Cetatea Deva",
    "Cetatea Rupea",
    "Cetatea Râșnov",
    "Cetatea Făgăraș",
    "Cetatea Poenari",
    "Cetatea Enisala",
    "Cetatea Histria",
    "Palatul Culturii din Iași",
    "Palatul Parlamentului",
  ],
  nature: [
    "Transfăgărășan",
    "Transalpina",
    "Lacul Roșu",
    "Cheile Bicazului",
    "Cheile Turzii",
    "Lacul Sfânta Ana",
    "Lacul Bâlea",
    "Lacul Vidraru",
    "Cascada Cailor",
    "Munții Bucegi",
    "Peștera Urșilor",
    "Peștera Muierilor",
    "Parcul Național Retezat",
    "Parcul Național Ceahlău",
    "Delta Dunării",
    "Babele, Munții Bucegi",
    "Sfinxul din Bucegi",
  ],
  sites: [
    "Mănăstirea Voroneț",
    "Mănăstirea Humor",
    "Mănăstirea Sucevița",
    "Mănăstirea Putna",
    "Mănăstirea Cozia",
    "Mănăstirea Curtea de Argeș",
    "Crucea Eroilor de pe Muntele Caraiman",
    "Adamclisi, Constanța",
    "Memorialul Sighet",
  ],
};

const iconSize = [38, 38];

const cityIcon = L.icon({
  iconUrl: "icons/buildings.png",
  iconSize,
});

const castleIcon = L.icon({
  iconUrl: "icons/castle.png",
  iconSize,
});

const natureIcon = L.icon({
  iconUrl: "icons/landscape.png",
  iconSize,
});

const siteIcon = L.icon({
  iconUrl: "icons/landmark.png",
  iconSize,
});

const mapLocations = [
  { name: "Arad", lat: 46.1865, lng: 21.3123, type: "city" },
  { name: "Oradea", lat: 47.0722, lng: 21.9217, type: "city" },
  { name: "Deva", lat: 45.8833, lng: 22.9167, type: "city" },
  { name: "Hunedoara", lat: 45.7667, lng: 22.9, type: "city" },
  { name: "Bucharest", lat: 44.4268, lng: 26.1025, type: "city" },
  { name: "Sibiu", lat: 45.7931, lng: 24.1213, type: "city" },
  { name: "Brașov", lat: 45.658, lng: 25.6012, type: "city" },
  { name: "Craiova", lat: 44.3302, lng: 23.7949, type: "city" },
  { name: "Baia Mare", lat: 47.6573, lng: 23.5681, type: "city" },
  { name: "Constanța", lat: 44.1733, lng: 28.6383, type: "city" },
  { name: "Bacău", lat: 46.5671, lng: 26.9134, type: "city" },
  { name: "Galați", lat: 45.4353, lng: 28.0079, type: "city" },
  { name: "Pitești", lat: 44.8565, lng: 24.8692, type: "city" },
  { name: "Ploiești", lat: 44.9459, lng: 26.036, type: "city" },
  { name: "Timișoara", lat: 45.7489, lng: 21.2087, type: "city" },
  { name: "Bușteni", lat: 45.4091, lng: 25.5345, type: "city" },
  { name: "Sighișoara", lat: 46.2197, lng: 24.7929, type: "city" },
  { name: "Râșnov", lat: 45.5939, lng: 25.4606, type: "city" },

  { name: "Castelul Corvinilor", lat: 45.7506, lng: 22.8886, type: "castle" },
  { name: "Castelul Peleș", lat: 45.3606, lng: 25.5427, type: "castle" },
  { name: "Castelul Bran", lat: 45.5156, lng: 25.3676, type: "castle" },
  {
    name: "Castelul Cantacuzino din Bușteni",
    lat: 45.4005,
    lng: 25.5417,
    type: "castle",
  },
  {
    name: "Ansamblul castelului Károlyi din Carei",
    lat: 47.6913,
    lng: 22.4646,
    type: "castle",
  },
  {
    name: "Castelul Sturdza de la Miclăușeni",
    lat: 47.0343,
    lng: 26.9816,
    type: "castle",
  },
  { name: "Cetatea Șoimoș", lat: 46.1543, lng: 21.6005, type: "site" },
  { name: "Cetatea Alba Carolina", lat: 46.077, lng: 23.5804, type: "site" },
  { name: "Cetatea Deva", lat: 45.8827, lng: 22.9072, type: "site" },
  { name: "Cetatea Rupea", lat: 46.0371, lng: 25.217, type: "site" },
  { name: "Cetatea Râșnov", lat: 45.5934, lng: 25.4606, type: "site" },
  { name: "Cetatea Făgăraș", lat: 45.8428, lng: 24.973, type: "site" },
  { name: "Cetatea Poenari", lat: 45.3563, lng: 24.6361, type: "site" },
  { name: "Cetatea Enisala", lat: 44.8723, lng: 28.8282, type: "site" },
  { name: "Cetatea Histria", lat: 44.5337, lng: 28.7663, type: "site" },
  {
    name: "Palatul Culturii din Iași",
    lat: 47.1585,
    lng: 27.5863,
    type: "site",
  },
  { name: "Palatul Parlamentului", lat: 44.4275, lng: 26.0876, type: "site" },

  { name: "Transfăgărășan", lat: 45.5986, lng: 24.617, type: "nature" },
  { name: "Transalpina", lat: 45.3084, lng: 23.676, type: "nature" },
  { name: "Lacul Roșu", lat: 46.791, lng: 25.7835, type: "nature" },
  { name: "Cheile Bicazului", lat: 46.7916, lng: 25.7955, type: "nature" },
  { name: "Cheile Turzii", lat: 46.5546, lng: 23.6926, type: "nature" },
  { name: "Lacul Sfânta Ana", lat: 46.1283, lng: 25.8734, type: "nature" },
  { name: "Lacul Bâlea", lat: 45.6146, lng: 24.6177, type: "nature" },
  { name: "Lacul Vidraru", lat: 45.3678, lng: 24.6304, type: "nature" },
  { name: "Cascada Cailor", lat: 47.6168, lng: 24.8562, type: "nature" },
  { name: "Munții Bucegi", lat: 45.396, lng: 25.451, type: "nature" },
  { name: "Peștera Urșilor", lat: 46.774, lng: 22.6955, type: "nature" },
  { name: "Peștera Muierilor", lat: 45.1622, lng: 23.8028, type: "nature" },
  {
    name: "Parcul Național Retezat",
    lat: 45.3667,
    lng: 22.8333,
    type: "nature",
  },
  {
    name: "Parcul Național Ceahlău",
    lat: 46.9816,
    lng: 25.9491,
    type: "nature",
  },
  { name: "Delta Dunării", lat: 45.0945, lng: 29.3909, type: "nature" },
  { name: "Babele, Munții Bucegi", lat: 45.4, lng: 25.47, type: "nature" },
  { name: "Sfinxul din Bucegi", lat: 45.3971, lng: 25.4638, type: "nature" },
];

// Fetch Wikipedia Data and Create Cards
async function fetchTopicCards(category, index) {
  const track = document.getElementById(`${category}-cards`); // this IS the track
  const list = topics[category];

  for (let i = 0; i < 2; i++) {
    for (const name of list) {
      const res = await fetch(
        `https://ro.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
          name
        )}`
      );
      const data = await res.json();

      const card = document.createElement("div");
      card.className = "card";

      // Store data for popup in data-* attributes
      card.dataset.title = data.title || "";
      card.dataset.extract = data.extract || "";
      card.dataset.link = data.content_urls?.desktop?.page || "#";
      card.dataset.thumb = data.thumbnail?.source || "";

      card.innerHTML = `
        ${
          data.thumbnail
            ? `<img src="${data.thumbnail.source}" alt="${data.title}">`
            : ""
        }
        <h3>${data.title}</h3>
      `;

      track.appendChild(card);
    }
  }

  // Delegate click handling to the track (only bind once per track)
  if (!track.dataset.clickBound) {
    track.addEventListener("click", (e) => {
      const card = e.target.closest(".card");
      if (!card) return;

      const data = {
        title: card.dataset.title,
        extract: card.dataset.extract,
        thumbnail: card.dataset.thumb ? { source: card.dataset.thumb } : null,
        content_urls: {
          desktop: { page: card.dataset.link },
        },
      };

      showPopup(data);
    });

    track.dataset.clickBound = "true";
  }

  // Start carousel movement after cards are loaded
  startCarousel(track, index);
}

// Popup Display
function showPopup(data) {
  document.getElementById("popupImage").src = data.thumbnail?.source || "";
  document.getElementById("popupTitle").textContent = data.title;
  document.getElementById("popupText").textContent = data.extract;
  document.getElementById("popupLink").href = data.content_urls.desktop.page;
  document.getElementById("popup").classList.remove("hidden");
}

document.getElementById("closePopup").addEventListener("click", () => {
  document.getElementById("popup").classList.add("hidden");
});

// Infinite Carousel Animation
function startCarousel(track, index) {
  let speed = 0.3;
  let position = 0;
  let direction = index % 2 === 0 ? 1 : -1; // alternate direction
  let isHovering = false;

  // Duplicate content for seamless infinite scroll
  if (track.children.length > 0 && track.children.length < 100) {
    track.innerHTML += track.innerHTML + track.innerHTML;
  }

  const totalWidth = track.scrollWidth / 3;

  function animate() {
    if (!isHovering) {
      position -= speed * direction;

      // Wrap both directions seamlessly
      if (position <= -totalWidth) position = 0;
      if (position >= 0) position = -totalWidth;

      track.style.transform = `translateX(${position}px)`;
    }
    requestAnimationFrame(animate);
  }

  animate();

  // Pause on hover
  const carousel = track.closest(".carousel");
  carousel.addEventListener("mouseenter", () => (isHovering = true));
  carousel.addEventListener("mouseleave", () => (isHovering = false));

  // Arrow controls
  const left = track
    .closest(".carousel-container")
    ?.querySelector(".arrow.left");
  const right = track
    .closest(".carousel-container")
    ?.querySelector(".arrow.right");

  if (left && right) {
    left.addEventListener("click", () => {
      direction = -1;
      smoothBoost();
    });
    right.addEventListener("click", () => {
      direction = 1;
      smoothBoost();
    });
  }

  // Smooth boost (accelerates then eases out)
  function smoothBoost() {
    let boost = 2;
    const boostStep = 0.05;
    const boostInterval = setInterval(() => {
      speed = boost;
      boost -= boostStep;
      if (boost <= 0.3) {
        speed = 0.3;
        clearInterval(boostInterval);
      }
    }, 100);
  }
}

function initMap() {
  const map = L.map("map").setView([45.9432, 24.9668], 7); // Center of Romania

  // Add OpenStreetMap tiles
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
  }).addTo(map);

  // Add markers WITH icons
  mapLocations.forEach((item) => {
    L.marker([item.lat, item.lng], { icon: getIconFor(item.type) })
      .addTo(map)
      .bindPopup(`<b>${item.name}</b><br>Click to view details`)
      .on("click", () => loadWikipediaPopup(item.name));
  });
}

function getIconFor(type) {
  switch (type) {
    case "city":
      return cityIcon;
    case "castle":
      return castleIcon;
    case "nature":
      return natureIcon;
    case "site":
      return siteIcon;
    default:
      return cityIcon;
  }
}

async function loadWikipediaPopup(name) {
  const res = await fetch(
    `https://ro.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
      name
    )}`
  );
  const data = await res.json();
  showPopup(data);
}

// Initialize all sections
const categories = ["cities", "foods", "castles", "nature", "sites"];
categories.forEach((category, index) => fetchTopicCards(category, index));
initMap();
