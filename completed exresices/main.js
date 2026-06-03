/* ============================================================
   main.js — Local Community Event Portal
   JavaScript Requirements Implementation
   ============================================================ */


/* ============================================================
   TASK 1: JavaScript Basics & Setup
   - console.log on load
   - alert when page is fully loaded
   ============================================================ */
console.log("Welcome to the Community Portal");

window.addEventListener("load", function () {
  alert("Welcome! The Community Event Portal is fully loaded.");
  // Breakpoint: inspect 'savedType' in DevTools Sources panel
  const savedType = localStorage.getItem("selectedEventType");
  if (savedType) {
    const sel = document.getElementById("eventType");
    if (sel) { sel.value = savedType; showEventFee(sel); }
  }
});


/* ============================================================
   TASK 2: Syntax, Data Types, and Operators
   - const for event name and event date
   - let for available seats
   - template literals
   - ++ / -- for seat count
   ============================================================ */

// const for event name and date
const featuredEventName = "Annual Community Gala";
const featuredEventDate = "2025-08-15";

// let for available seats
let availableSeats = 50;

// Template literal combining event info
const eventSummary = `Event: ${featuredEventName} | Date: ${featuredEventDate} | Seats Available: ${availableSeats}`;
console.log("Task 2 - Event Summary:", eventSummary);

// ++ to decrement seats when a registration occurs (called in registerUser)
function decrementSeats() {
  availableSeats--;
  console.log("Task 2 - Seats remaining after registration:", availableSeats);
}


/* ============================================================
   TASK 3: Conditionals, Loops, and Error Handling
   - if-else to hide past/full events
   - forEach() to display events
   - try-catch in registration logic
   ============================================================ */

// Sample events array used across tasks 3–6
const eventsData = [
  { id: 1, name: "Annual Art Fair",        date: "2025-08-10", category: "art",    seats: 20, past: false },
  { id: 2, name: "City Marathon",          date: "2025-08-15", category: "sports", seats: 0,  past: false },  // full
  { id: 3, name: "Farmers Market",         date: "2024-01-01", category: "food",   seats: 10, past: true  },  // past
  { id: 4, name: "Music Festival",         date: "2025-09-04", category: "music",  seats: 35, past: false },
  { id: 5, name: "Outdoor Yoga Day",       date: "2025-09-10", category: "sports", seats: 15, past: false },
  { id: 6, name: "International Food Fest",date: "2025-09-20", category: "food",   seats: 25, past: false },
  { id: 7, name: "Workshop on Baking",     date: "2025-10-05", category: "food",   seats: 12, past: false },
  { id: 8, name: "Jazz Night",             date: "2025-10-12", category: "music",  seats: 30, past: false },
];

// if-else: only show upcoming events that have seats (Task 3)
function getVisibleEvents(list) {
  const visible = [];
  list.forEach(function (ev) {
    if (ev.past) {
      // Hide past events
      console.log("Task 3 - Hidden (past):", ev.name);
    } else if (ev.seats <= 0) {
      // Hide full events
      console.log("Task 3 - Hidden (full):", ev.name);
    } else {
      visible.push(ev);
    }
  });
  return visible;
}

// try-catch wrapped registration logic (Task 3)
function safeRegister(eventObj) {
  try {
    if (!eventObj) throw new Error("Event not found.");
    if (eventObj.past)    throw new Error("Cannot register for a past event.");
    if (eventObj.seats <= 0) throw new Error("This event is fully booked.");
    eventObj.seats--;
    decrementSeats();
    console.log("Task 3 - Registration successful for:", eventObj.name);
    return true;
  } catch (err) {
    console.log("Task 3 - Registration error:", err.message);
    alert("Registration failed: " + err.message);
    return false;
  }
}


/* ============================================================
   TASK 4: Functions, Scope, Closures, Higher-Order Functions
   - addEvent(), registerUser(), filterEventsByCategory()
   - closure to track total registrations per category
   - callbacks with filtering for dynamic search
   ============================================================ */

// Closure: tracks total registrations per category (Task 4)
function makeCategoryTracker() {
  const totals = {}; // private via closure
  return {
    register: function (category) {
      totals[category] = (totals[category] || 0) + 1;
      console.log("Task 4 - Closure tracker — registrations for", category + ":", totals[category]);
    },
    getTotals: function () { return totals; }
  };
}
const categoryTracker = makeCategoryTracker();

// addEvent: adds a new event object to eventsData
function addEvent(name, date, category, seats) {
  const newEvent = {
    id: eventsData.length + 1,
    name: name,
    date: date,
    category: category,
    seats: seats,
    past: false
  };
  eventsData.push(newEvent); // also satisfies Task 6 .push()
  console.log("Task 4 - addEvent() added:", newEvent.name);
  renderEventCards(eventsData);
}

// registerUser: registers a user for an event by id
function registerUser(eventId) {
  // Breakpoint: inspect 'eventId' and 'found' in DevTools
  console.log("Task 4/13 - registerUser() called for event id:", eventId);
  const found = eventsData.find(function (e) { return e.id === eventId; });
  const success = safeRegister(found);
  if (success) {
    categoryTracker.register(found.category);
    renderEventCards(eventsData);       // update UI (Task 7)
    showRegistrationStatus(found.name, true);
  }
}

// filterEventsByCategory: higher-order function with callback (Task 4)
function filterEventsByCategory(list, matchFn) {
  return list.filter(matchFn);
}


/* ============================================================
   TASK 5: Objects and Prototypes
   - Event constructor / class
   - checkAvailability() on prototype
   - Object.entries()
   ============================================================ */

// Event constructor (Task 5)
function CommunityEvent(name, date, category, seats) {
  this.name     = name;
  this.date     = date;
  this.category = category;
  this.seats    = seats;
}

// checkAvailability on prototype (Task 5)
CommunityEvent.prototype.checkAvailability = function () {
  return this.seats > 0
    ? `${this.name} has ${this.seats} seat(s) available.`
    : `${this.name} is fully booked.`;
};

// Demo: create an instance and use Object.entries() (Task 5)
const sampleEvent = new CommunityEvent("Workshop on Baking", "2025-10-05", "food", 12);
console.log("Task 5 - checkAvailability():", sampleEvent.checkAvailability());
console.log("Task 5 - Object.entries():");
Object.entries(sampleEvent).forEach(function ([key, value]) {
  console.log("  ", key, ":", value);
});


/* ============================================================
   TASK 6: Arrays and Methods
   - .push() — already used in addEvent()
   - .filter() for music events
   - .map() to format event names
   ============================================================ */

// .filter(): only music events (Task 6)
const musicEvents = eventsData.filter(function (e) { return e.category === "music"; });
console.log("Task 6 - Music events (.filter()):", musicEvents.map(function (e) { return e.name; }));

// .map(): format event names (Task 6)  e.g. "Workshop on Baking"
const formattedNames = eventsData.map(function (e) {
  return e.name.charAt(0).toUpperCase() + e.name.slice(1);
});
console.log("Task 6 - Formatted event names (.map()):", formattedNames);


/* ============================================================
   TASK 7: DOM Manipulation
   - querySelector(), createElement()
   - Dynamically create event cards
   - Append to page
   - Update UI on register / cancel
   ============================================================ */

// Render event cards dynamically (Tasks 7, 3)
function renderEventCards(list) {
  const container = document.querySelector("#js-events-container");
  if (!container) return;
  container.innerHTML = ""; // clear existing cards

  const visible = getVisibleEvents(list);

  if (visible.length === 0) {
    container.innerHTML = "<p>No upcoming events available.</p>";
    return;
  }

  visible.forEach(function (ev) {
    // createElement (Task 7)
    const card = document.createElement("div");
    card.className = "eventCard js-event-card";
    card.setAttribute("data-id", ev.id);

    card.innerHTML = `
      <h3>${ev.name}</h3>
      <p><strong>Date:</strong> ${ev.date}</p>
      <p><strong>Category:</strong> ${ev.category}</p>
      <p><strong>Seats:</strong> <span class="seat-count">${ev.seats}</span></p>
      <button class="js-register-btn" data-id="${ev.id}" id="registerBtn">Register</button>
      <button class="js-cancel-btn" data-id="${ev.id}">Cancel</button>
      <p class="js-status-msg" id="status-${ev.id}"></p>
    `;

    // onclick for Register (Task 8)
    card.querySelector(".js-register-btn").onclick = function () {
      registerUser(ev.id);
    };

    // onclick for Cancel — update UI (Task 7)
    card.querySelector(".js-cancel-btn").onclick = function () {
      showRegistrationStatus(ev.name, false);
      console.log("Task 7 - Cancel clicked for:", ev.name);
    };

    // jQuery fadeIn for event card (Task 14) — if jQuery available
    container.appendChild(card);
    if (typeof $ !== "undefined") {
      $(card).hide().fadeIn(600); // Task 14: .fadeIn()
    }
  });
}

// Update UI status message after register / cancel (Task 7)
function showRegistrationStatus(eventName, registered) {
  const statusEl = document.querySelector("#js-registration-status");
  if (!statusEl) return;
  statusEl.textContent = registered
    ? `✅ You have registered for: ${eventName}`
    : `❌ Registration cancelled for: ${eventName}`;
  statusEl.style.color = registered ? "green" : "#c0392b";
}


/* ============================================================
   TASK 8: Event Handling
   - onclick on Register buttons (done in renderEventCards)
   - onchange for category filtering
   - keydown for event search
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {

  // onchange: category filter dropdown (Task 8)
  const categoryFilter = document.querySelector("#js-category-filter");
  if (categoryFilter) {
    categoryFilter.onchange = function () {
      const selected = this.value;
      console.log("Task 8 - Category filter changed to:", selected);
      // Use spread operator to clone before filtering (Task 10)
      const cloned = [...eventsData];
      const filtered = selected === "all"
        ? cloned
        : filterEventsByCategory(cloned, function (e) { return e.category === selected; });
      renderEventCards(filtered);
    };
  }

  // keydown: event search (Task 8)
  const searchInput = document.querySelector("#js-event-search");
  if (searchInput) {
    searchInput.addEventListener("keydown", function (e) {
      // Breakpoint: inspect 'e.key' and 'searchInput.value' in DevTools
      const query = searchInput.value.toLowerCase();
      console.log("Task 8 - Search keydown, query:", query);
      const results = eventsData.filter(function (ev) {
        return ev.name.toLowerCase().includes(query);
      });
      renderEventCards(results);
    });
  }

  // Initial render
  renderEventCards(eventsData);

  /* ============================================================
     TASK 9: Async JavaScript, Promises, Async/Await
     - fetch with .then()/.catch()
     - async/await version
     - loading spinner
     ============================================================ */

  // Show/hide loading spinner helper
  function setSpinner(show) {
    const spinner = document.querySelector("#js-spinner");
    if (spinner) spinner.style.display = show ? "block" : "none";
  }

  // Promise-based fetch (Task 9)
  // DevTools Network tab: watch GET request to jsonplaceholder
  console.log("Task 9 - Fetching events with .then()/.catch()...");
  setSpinner(true);
  fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
    .then(function (response) {
      if (!response.ok) throw new Error("Network response was not OK");
      return response.json();
    })
    .then(function (data) {
      setSpinner(false);
      console.log("Task 9 - .then() fetch success, data:", data);
      // Display fetched posts in the fetched-events container
      const fetchContainer = document.querySelector("#js-fetched-events");
      if (fetchContainer) {
        fetchContainer.innerHTML = data.map(function (post) {
          return `<div class="eventCard"><strong>${post.title}</strong><p>${post.body.substring(0, 80)}…</p></div>`;
        }).join("");
      }
    })
    .catch(function (err) {
      setSpinner(false);
      console.log("Task 9 - .then() fetch error:", err.message);
    });

  // async/await version — same endpoint (Task 9)
  async function fetchEventsAsync() {
    // Breakpoint: step through this function in DevTools Sources
    console.log("Task 9 - fetchEventsAsync() called (async/await)");
    setSpinner(true);
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
      if (!response.ok) throw new Error("Fetch failed");
      const data = await response.json();
      setSpinner(false);
      console.log("Task 9 - async/await fetch success:", data);
    } catch (err) {
      setSpinner(false);
      console.log("Task 9 - async/await fetch error:", err.message);
    }
  }
  fetchEventsAsync();


  /* ============================================================
     TASK 11: Working with Forms
     - Capture name, email, selected event via form.elements
     - event.preventDefault()
     - Validate inputs
     - Show inline validation errors
     ============================================================ */

  const jsForm = document.querySelector("#js-registration-form");
  if (jsForm) {
    jsForm.addEventListener("submit", function (event) {
      event.preventDefault(); // Task 11
      // Breakpoint: inspect form.elements in DevTools
      console.log("Task 11/13 - Form submitted (preventDefault called)");

      // Capture via form.elements (Task 11)
      const nameVal    = jsForm.elements["js_name"].value.trim();
      const emailVal   = jsForm.elements["js_email"].value.trim();
      const eventVal   = jsForm.elements["js_event_select"].value;

      console.log("Task 13 - Form values — name:", nameVal, "| email:", emailVal, "| event:", eventVal);

      // Clear previous inline errors
      document.querySelector("#js-err-name").textContent  = "";
      document.querySelector("#js-err-email").textContent = "";
      document.querySelector("#js-err-event").textContent = "";

      // Validate (Task 11)
      let valid = true;
      if (!nameVal) {
        document.querySelector("#js-err-name").textContent = "Name is required.";
        valid = false;
      }
      if (!emailVal || !emailVal.includes("@")) {
        document.querySelector("#js-err-email").textContent = "Valid email is required.";
        valid = false;
      }
      if (!eventVal) {
        document.querySelector("#js-err-event").textContent = "Please select an event.";
        valid = false;
      }

      if (!valid) return;

      // POST via fetch (Task 12)
      postRegistration({ name: nameVal, email: emailVal, event: eventVal });
    });
  }


  /* ============================================================
     TASK 12: AJAX & Fetch API
     - fetch() POST registration data
     - Success and failure messages
     - setTimeout() to simulate delay
     ============================================================ */

  function postRegistration(data) {
    // Breakpoint: inspect 'data' object before POST
    console.log("Task 12/13 - POSTing registration data:", data);

    const msgEl = document.querySelector("#js-fetch-status");
    if (msgEl) msgEl.textContent = "Submitting…";

    // setTimeout simulates delayed response (Task 12)
    setTimeout(function () {
      // DevTools Network tab: watch this POST request
      fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })
        .then(function (res) {
          if (!res.ok) throw new Error("POST failed with status " + res.status);
          return res.json();
        })
        .then(function (result) {
          console.log("Task 12/13 - API response:", result);
          if (msgEl) {
            msgEl.textContent = "✅ Registration submitted successfully! (ID: " + result.id + ")";
            msgEl.style.color = "green";
          }
        })
        .catch(function (err) {
          console.log("Task 12/13 - POST error:", err.message);
          if (msgEl) {
            msgEl.textContent = "❌ Submission failed: " + err.message;
            msgEl.style.color = "red";
          }
        });
    }, 1500); // 1.5s simulated delay
  }


  /* ============================================================
     TASK 10: Modern JavaScript Features
     - let / const (used throughout)
     - default parameters
     - destructuring
     - spread operator (also used in category filter above)
     ============================================================ */

  // Default parameters (Task 10)
  function createEventSummary(name = "TBD", date = "TBD", category = "general") {
    return `[${category.toUpperCase()}] ${name} — ${date}`;
  }
  console.log("Task 10 - Default params:", createEventSummary());
  console.log("Task 10 - With values:", createEventSummary("Jazz Night", "2025-10-12", "music"));

  // Destructuring to extract event name, date, category (Task 10)
  const { name: evName, date: evDate, category: evCat } = eventsData[0];
  console.log(`Task 10 - Destructuring: name="${evName}", date="${evDate}", category="${evCat}"`);

  // Spread operator: clone event list before filtering (Task 10)
  const clonedEvents = [...eventsData];
  console.log("Task 10 - Spread clone length:", clonedEvents.length);


  /* ============================================================
     TASK 14: jQuery
     - $('#registerBtn').click(...)
     - .fadeIn() / .fadeOut() on event cards
     - Comment explaining ONE benefit of React/Vue
     ============================================================ */

  /*
   * Framework benefit comment (Task 14):
   * React and Vue use a virtual DOM and component-based architecture,
   * which makes it easier to build and maintain large, dynamic UIs
   * without manually managing DOM updates for every state change.
   */

  if (typeof $ !== "undefined") {
    // jQuery click on #registerBtn (Task 14)
    $('#registerBtn').click(function () {
      console.log("Task 14 - jQuery #registerBtn click fired");
      $(this).closest('.js-event-card').fadeOut(500, function () { // .fadeOut() Task 14
        $(this).fadeIn(400); // .fadeIn() Task 14
      });
    });
  }

}); // end DOMContentLoaded
