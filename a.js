// ================= CAR DATA =================
const carFleet = [
  { id: 'car-001', name: 'Tesla Model 3', type: 'electric', price: 89, emoji: '⚡' },
  { id: 'car-002', name: 'BMW 5 Series', type: 'luxury', price: 120, emoji: '🌟' },
  { id: 'car-003', name: 'Porsche 911', type: 'sports', price: 250, emoji: '🏎️' },
];

// ================= STATE =================
let bookings = [];
let currentFilter = 'all';

// ================= RENDER CARS =================
function renderCars() {
  const grid = document.getElementById("cars-grid");
  grid.innerHTML = carFleet.map(car => `
    <div class="glass-card rounded-xl p-5 shadow-lg">
      <div class="text-6xl text-center mb-4">${car.emoji}</div>
      <h3 class="font-display font-bold text-lg">${car.name}</h3>
      <p class="text-slate-600 capitalize">${car.type}</p>
      <p class="text-orange-600 font-bold mt-2">$${car.price}/day</p>
      <button onclick="bookCar('${car.id}')" class="booking-gradient text-white px-4 py-2 rounded-lg mt-4">
        Book Now
      </button>
    </div>
  `).join("");
}

// ================= BOOK CAR =================
function bookCar(id) {
  const car = carFleet.find(c => c.id === id);
  bookings.push(car);
  showToast("Booking confirmed!");
  showSection("bookings");
  renderBookings();
}

// ================= BOOKINGS =================
function renderBookings() {
  const list = document.getElementById("bookings-list");
  const empty = document.getElementById("no-bookings");

  if (bookings.length === 0) {
    empty.classList.remove("hidden");
    list.innerHTML = "";
    return;
  }

  empty.classList.add("hidden");
  list.innerHTML = bookings.map(b => `
    <div class="glass-card p-4 rounded-xl mb-3">
      <span class="text-xl">${b.emoji}</span>
      <strong>${b.name}</strong> - $${b.price}/day
    </div>
  `).join("");
}

// ================= NAV =================
function showSection(section) {
  document.getElementById("cars-section").classList.toggle("hidden", section !== "cars");
  document.getElementById("bookings-section").classList.toggle("hidden", section !== "bookings");
  document.getElementById("hero-section").classList.toggle("hidden", section === "bookings");
}

// ================= TOAST =================
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.className = "fixed bottom-6 right-6 bg-emerald-500 text-white px-4 py-3 rounded-xl";
  setTimeout(() => toast.className = "hidden", 3000);
}

// ================= INIT =================
renderCars();