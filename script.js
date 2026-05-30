// script.js - Part 2 Final - Rich Features
// Features: Map, Driver Query, Customer Monitoring, Payment Simulation

let bookings = JSON.parse(localStorage.getItem('cabsBookings')) || [];
let map, pickupMarker;

// Fake drivers data
const availableDrivers = [
    { id: "D001", name: "Ahmed Khan", location: "Auckland CBD", rating: 4.8, car: "Toyota Camry", eta: "4 min" },
    { id: "D002", name: "Maria Santos", location: "Ponsonby", rating: 4.9, car: "Honda Civic", eta: "7 min" },
    { id: "D003", name: "James Wilson", location: "Newmarket", rating: 4.6, car: "Hyundai Sonata", eta: "12 min" }
];

function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(page + '-page').classList.add('active');
    
    if (page === 'history') loadHistory();
    if (page === 'drivers') loadDrivers();
    if (page === 'booking' && !map) setTimeout(initMap, 100);
}

function initMap() {
    map = L.map('map').setView([-36.8485, 174.7633], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

    map.on('click', function(e) {
        if (pickupMarker) map.removeLayer(pickupMarker);
        pickupMarker = L.marker(e.latlng, {draggable: true}).addTo(map)
            .bindPopup("Selected Pickup - Drag to adjust").openPopup();
    });

    pickupMarker = L.marker([-36.8485, 174.7633], {draggable: true}).addTo(map)
        .bindPopup("Auckland CBD").openPopup();
}

function loadDrivers() {
    const container = document.getElementById('drivers-list');
    let html = '<div class="drivers-grid">';
    
    availableDrivers.forEach(driver => {
        html += `
            <div class="driver-card">
                <h3>${driver.name}</h3>
                <p><strong>Car:</strong> ${driver.car}</p>
                <p><strong>Rating:</strong> ${driver.rating} ?</p>
                <p><strong>ETA:</strong> ${driver.eta}</p>
                <p><strong>Location:</strong> ${driver.location}</p>
                <button onclick="selectDriver('${driver.id}')">Request This Driver</button>
            </div>`;
    });
    html += '</div>';
    container.innerHTML = html;
}

function selectDriver(driverId) {
    alert(`Driver ${driverId} has been requested! They will arrive shortly.`);
}

function submitBooking() {
    const cname = document.getElementById('cname').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    if (!cname || !phone || !date || !time) {
        alert("Please fill all fields");
        return;
    }

    const newBooking = {
        booking_number: "BRN" + String(1000 + bookings.length).padStart(5, '0'),
        date: date,
        time: time,
        status: "pending_payment",
        customer_name: cname,
        amount: (25 + Math.random() * 30).toFixed(2)
    };

    bookings.push(newBooking);
    localStorage.setItem('cabsBookings', JSON.stringify(bookings));

    // Simulate payment
    if (confirm(`Total fare: $${newBooking.amount}\n\nProceed to payment?`)) {
        newBooking.status = "paid";
        alert(`? Payment successful!\nBooking Reference: ${newBooking.booking_number}\nStatus: Confirmed`);
        loadHistory();
    }
}

function loadHistory() {
    const container = document.getElementById('history-list');
    if (bookings.length === 0) {
        container.innerHTML = "<p>No bookings yet.</p>";
        return;
    }

    let html = `<h3>Your Bookings (${bookings.length})</h3><table>
                <tr><th>Ref</th><th>Date</th><th>Time</th><th>Amount</th><th>Status</th></tr>`;

    bookings.forEach(b => {
        html += `<tr>
            <td>${b.booking_number}</td>
            <td>${b.date}</td>
            <td>${b.time}</td>
            <td>$${b.amount || '25.00'}</td>
            <td style="color: ${b.status === 'paid' ? 'green' : 'orange'}">${b.status}</td>
        </tr>`;
    });
    html += `</table>`;
    container.innerHTML = html;
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    showPage('booking');
});