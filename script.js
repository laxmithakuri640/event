// Select form and table body
const eventForm = document.getElementById("eventForm");
const eventsTableBody = document.querySelector("#eventsTable tbody");

// Load events from localStorage
let events = JSON.parse(localStorage.getItem("events")) || [];

// Display events
function displayEvents() {
    eventsTableBody.innerHTML = "";
    events.forEach((event, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${event.title}</td>
            <td>${event.date}</td>
            <td>${event.time}</td>
            <td>${event.location}</td>
            <td>${event.description}</td>
            <td class="actions">
                <button onclick="editEvent(${index})">Edit</button>
                <button onclick="deleteEvent(${index})">Delete</button>
            </td>
        `;

        eventsTableBody.appendChild(row);
    });
}

// Add new event
eventForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const newEvent = {
        title: document.getElementById("title").value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        location: document.getElementById("location").value,
        description: document.getElementById("description").value
    };

    events.push(newEvent);
    localStorage.setItem("events", JSON.stringify(events));
    displayEvents();
    eventForm.reset();
});

// Delete event
function deleteEvent(index) {
    if (confirm("Are you sure you want to delete this event?")) {
        events.splice(index, 1);
        localStorage.setItem("events", JSON.stringify(events));
        displayEvents();
    }
}

// Edit event
function editEvent(index) {
    const event = events[index];
    document.getElementById("title").value = event.title;
    document.getElementById("date").value = event.date;
    document.getElementById("time").value = event.time;
    document.getElementById("location").value = event.location;
    document.getElementById("description").value = event.description;

    // Remove old event
    events.splice(index, 1);
    localStorage.setItem("events", JSON.stringify(events));
    displayEvents();
}

// Initial display
displayEvents();