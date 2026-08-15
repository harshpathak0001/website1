const map = L.map("map").setView([30.7046, 76.7179], 12);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

const travelers = [
  {
    id: "sim-a",
    name: "Car A (simulated)",
    color: "#3d9cf0",
    speedKmh: 62,
    lat: 30.7046,
    lng: 76.7179,
    heading: 40,
  },
  {
    id: "sim-b",
    name: "Car B (simulated)",
    color: "#f0b43d",
    speedKmh: 54,
    lat: 30.695,
    lng: 76.74,
    heading: 210,
  },
  {
    id: "sim-c",
    name: "Bike C (simulated)",
    color: "#5fd08a",
    speedKmh: 38,
    lat: 30.72,
    lng: 76.70,
    heading: 120,
  },
];

const markers = new Map();
const listEl = document.getElementById("traveler-list");
const shareBtn = document.getElementById("share-location");
const stopBtn = document.getElementById("stop-share");
let watchId = null;
let you = null;

function markerHtml(color) {
  return `<div style="width:16px;height:16px;border-radius:50%;background:${color};border:2px solid white;box-shadow:0 0 0 2px ${color}"></div>`;
}

function upsertMarker(person) {
  const icon = L.divIcon({
    className: "",
    html: markerHtml(person.color),
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });

  if (markers.has(person.id)) {
    markers.get(person.id).setLatLng([person.lat, person.lng]).setIcon(icon);
    return;
  }

  const marker = L.marker([person.lat, person.lng], { icon }).addTo(map);
  marker.bindPopup(person.name);
  markers.set(person.id, marker);
}

function renderList() {
  const everyone = you ? [...travelers, you] : travelers;
  listEl.innerHTML = everyone
    .map(
      (person) => `
      <article class="card">
        <header>
          <span class="dot" style="background:${person.color}"></span>
          ${person.name}
        </header>
        <p class="meta">${Math.round(person.speedKmh)} km/h · ${person.lat.toFixed(4)}, ${person.lng.toFixed(4)}</p>
      </article>
    `,
    )
    .join("");
}

function moveSimulated() {
  for (const person of travelers) {
    const metersPerSecond = (person.speedKmh * 1000) / 3600;
    const step = metersPerSecond * 0.8;
    const rad = (person.heading * Math.PI) / 180;
    const dLat = (step * Math.cos(rad)) / 111320;
    const dLng =
      (step * Math.sin(rad)) /
      (111320 * Math.cos((person.lat * Math.PI) / 180));
    person.lat += dLat;
    person.lng += dLng;
    person.heading = (person.heading + (Math.random() * 8 - 4) + 360) % 360;
    person.speedKmh = Math.max(
      20,
      Math.min(90, person.speedKmh + (Math.random() * 6 - 3)),
    );
    upsertMarker(person);
  }
  renderList();
}

function speedFromPosition(position) {
  if (typeof position.coords.speed === "number" && position.coords.speed >= 0) {
    return position.coords.speed * 3.6;
  }
  return 0;
}

function onYouPosition(position) {
  you = {
    id: "you",
    name: "You (this device)",
    color: "#e85d75",
    speedKmh: speedFromPosition(position),
    lat: position.coords.latitude,
    lng: position.coords.longitude,
    heading: position.coords.heading || 0,
  };
  upsertMarker(you);
  map.setView([you.lat, you.lng], Math.max(map.getZoom(), 13));
  renderList();
}

shareBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    alert("This browser cannot share GPS location.");
    return;
  }
  watchId = navigator.geolocation.watchPosition(onYouPosition, (error) => {
    alert("Location failed: " + error.message);
  }, {
    enableHighAccuracy: true,
    maximumAge: 2000,
  });
  shareBtn.disabled = true;
  stopBtn.disabled = false;
});

stopBtn.addEventListener("click", () => {
  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }
  if (you && markers.has(you.id)) {
    map.removeLayer(markers.get(you.id));
    markers.delete(you.id);
  }
  you = null;
  shareBtn.disabled = false;
  stopBtn.disabled = true;
  renderList();
});

for (const person of travelers) {
  upsertMarker(person);
}
renderList();
setInterval(moveSimulated, 800);
