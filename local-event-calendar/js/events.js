// Sample events are shown until users create their own events in the dashboard.
var sampleEvents = [
    { title: 'Riverside Acoustic Sessions', category: 'Music', date: '2026-11-28', time: '7:00 PM', location: 'Riverside Park, Downtown', organizer: 'City Sounds', color: 'image-music', icon: '♫' },
    { title: 'Creative Clay: Beginner’s Studio', category: 'Workshop', date: '2026-11-29', time: '10:00 AM', location: 'The Makers Hall, West End', organizer: 'Clay Collective', color: 'image-workshop', icon: '✦' },
    { title: 'Night Market Food Walk', category: 'Food', date: '2026-12-02', time: '6:30 PM', location: 'Old Town Square', organizer: 'Taste Local', color: 'image-food', icon: '♨' },
    { title: 'Sunset Community Run', category: 'Sports', date: '2026-12-05', time: '5:30 PM', location: 'Greenway Trail', organizer: 'Run Together', color: 'image-music', icon: '◉' },
    { title: 'Indie Film Club: Open Screening', category: 'Arts', date: '2026-12-07', time: '3:00 PM', location: 'Arcade Cinema, Downtown', organizer: 'Indie Film Club', color: 'image-workshop', icon: '◒' },
    { title: 'Local Makers Pop-up', category: 'Community', date: '2026-12-12', time: '11:00 AM', location: 'Station Plaza, West End', organizer: 'Makers Network', color: 'image-food', icon: '♡' },
    { title: 'Morning Yoga in the Park', category: 'Sports', date: '2026-12-13', time: '7:00 AM', location: 'Riverside Park, Downtown', organizer: 'Breathe Studio', color: 'image-music', icon: '◉' },
    { title: 'Coffee and Conversation', category: 'Community', date: '2026-12-14', time: '4:00 PM', location: 'Bean House, West End', organizer: 'Neighbourhood Circle', color: 'image-food', icon: '♡' },
    { title: 'Watercolour for Absolute Beginners', category: 'Workshop', date: '2026-12-15', time: '2:00 PM', location: 'The Makers Hall, West End', organizer: 'Art Corner', color: 'image-workshop', icon: '✦' },
    { title: 'Winter Jazz Evening', category: 'Music', date: '2026-12-16', time: '8:00 PM', location: 'Blue Note Cafe, Downtown', organizer: 'City Sounds', color: 'image-music', icon: '♫' },
    { title: 'Street Food Festival', category: 'Food', date: '2026-12-18', time: '12:00 PM', location: 'Old Town Square', organizer: 'Taste Local', color: 'image-food', icon: '♨' },
    { title: 'Photography Walk: City Lights', category: 'Arts', date: '2026-12-19', time: '6:00 PM', location: 'Station Plaza, Downtown', organizer: 'Frame Collective', color: 'image-workshop', icon: '◒' },
    { title: 'Sunday Badminton Social', category: 'Sports', date: '2026-12-20', time: '9:00 AM', location: 'Greenway Sports Centre', organizer: 'Play Together', color: 'image-music', icon: '◉' },
    { title: 'Book Swap and Story Circle', category: 'Community', date: '2026-12-21', time: '5:00 PM', location: 'Central Library, Downtown', organizer: 'Read Local', color: 'image-food', icon: '♡' },
    { title: 'Handmade Candle Workshop', category: 'Workshop', date: '2026-12-22', time: '3:30 PM', location: 'The Makers Hall, West End', organizer: 'Glow Studio', color: 'image-workshop', icon: '✦' },
    { title: 'Open Mic at The Courtyard', category: 'Music', date: '2026-12-23', time: '7:30 PM', location: 'Courtyard Cafe, Old Town', organizer: 'Open Stage', color: 'image-music', icon: '♫' },
    { title: 'Holiday Baking Class', category: 'Food', date: '2026-12-24', time: '11:00 AM', location: 'Community Kitchen, West End', organizer: 'Sweet Street', color: 'image-food', icon: '♨' },
    { title: 'Gallery Sketching Afternoon', category: 'Arts', date: '2026-12-26', time: '1:00 PM', location: 'Modern Gallery, Downtown', organizer: 'Art Corner', color: 'image-workshop', icon: '◒' },
    { title: 'New Year Neighbourhood Picnic', category: 'Community', date: '2026-12-28', time: '12:30 PM', location: 'Riverside Park, Downtown', organizer: 'Neighbourhood Circle', color: 'image-food', icon: '♡' },
    { title: 'Beginner Cycling Meet-up', category: 'Sports', date: '2026-12-30', time: '8:00 AM', location: 'Greenway Trail', organizer: 'Ride Local', color: 'image-music', icon: '◉' }
];

var searchInput = document.getElementById('event-search');
var categoryFilter = document.getElementById('category-filter');
var locationFilter = document.getElementById('location-filter');
var eventsList = document.getElementById('events-list');
var eventCount = document.getElementById('event-count');
var resultsMessage = document.getElementById('results-message');
var emptyState = document.getElementById('empty-state');

function formatEventDate(dateText) {
    var date = new Date(dateText + 'T12:00:00');
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase();
}

function createEventCard(event) {
    return '<article class="event-card">' +
        '<div class="event-image ' + event.color + '"><span>' + event.icon + '</span><span class="event-tag">' + event.category + '</span></div>' +
        '<div class="event-card-content"><p class="event-date">' + formatEventDate(event.date) + ' · ' + event.time + '</p>' +
        '<h3><a href="event-details.html">' + event.title + '</a></h3><p class="event-location">📍 ' + event.location + '</p>' +
        '<div class="event-card-footer"><span>By ' + event.organizer + '</span><a href="event-details.html" aria-label="View ' + event.title + '">→</a></div></div></article>';
}

function showEvents() {
    if (!eventsList) return;
    var searchTerm = searchInput.value.toLowerCase().trim();
    var category = categoryFilter.value;
    var location = locationFilter.value;
    var matchingEvents = sampleEvents.filter(function (event) {
        var matchesSearch = event.title.toLowerCase().includes(searchTerm) || event.organizer.toLowerCase().includes(searchTerm);
        var matchesCategory = !category || event.category === category;
        var matchesLocation = !location || event.location.includes(location);
        return matchesSearch && matchesCategory && matchesLocation;
    });
    eventsList.innerHTML = matchingEvents.map(createEventCard).join('');
    eventCount.textContent = matchingEvents.length + (matchingEvents.length === 1 ? ' event' : ' events');
    emptyState.hidden = matchingEvents.length !== 0;
    eventsList.hidden = matchingEvents.length === 0;
    resultsMessage.textContent = searchTerm ? 'Results for “' + searchInput.value.trim() + '”' : 'Showing all upcoming events';
}

function clearFilters() {
    searchInput.value = '';
    categoryFilter.value = '';
    locationFilter.value = '';
    showEvents();
}

if (eventsList) {
    var queryValues = new URLSearchParams(window.location.search);
    searchInput.value = queryValues.get('search') || '';
    categoryFilter.value = queryValues.get('category') || '';
    document.getElementById('event-filters').addEventListener('submit', function (event) { event.preventDefault(); showEvents(); });
    document.getElementById('reset-filters').addEventListener('click', clearFilters);
    document.getElementById('empty-reset').addEventListener('click', clearFilters);
    showEvents();
}

// Dashboard event creation uses the same localStorage data in this browser.
function getCreatedEvents() { return JSON.parse(localStorage.getItem('lecCreatedEvents') || '[]'); }
function saveCreatedEvents(events) { localStorage.setItem('lecCreatedEvents', JSON.stringify(events)); }
function renderMyEvents() {
    var myEvents = document.getElementById('my-events');
    if (!myEvents) return;
    var createdEvents = getCreatedEvents();
    document.getElementById('my-event-count').textContent = createdEvents.length;
    document.getElementById('pending-count').textContent = createdEvents.filter(function (item) { return item.status === 'Pending'; }).length;
    document.getElementById('approved-count').textContent = createdEvents.filter(function (item) { return item.status === 'Approved'; }).length;
    myEvents.innerHTML = createdEvents.length ? createdEvents.map(function (item, index) { return '<article class="my-event"><div><span class="status status-pending">' + item.status + '</span><h3>' + item.title + '</h3><p>' + item.date + ' · ' + item.location + '</p></div><button class="text-button" type="button" data-delete="' + index + '">Delete</button></article>'; }).join('') : '<p class="empty-copy">You have not created an event yet. Use the form to add your first event.</p>';
    myEvents.querySelectorAll('[data-delete]').forEach(function (button) { button.addEventListener('click', function () { var events = getCreatedEvents(); events.splice(Number(button.dataset.delete), 1); saveCreatedEvents(events); renderMyEvents(); }); });
}
var createEventForm = document.getElementById('create-event-form');
if (createEventForm) {
    var activeUser = JSON.parse(localStorage.getItem('lecCurrentUser') || 'null');
    if (activeUser) document.getElementById('dashboard-welcome').textContent = 'Welcome back, ' + activeUser.name;
    createEventForm.addEventListener('submit', function (event) { event.preventDefault(); var created = getCreatedEvents(); created.push({ title: document.getElementById('event-title').value, category: document.getElementById('event-category').value, date: document.getElementById('event-date').value, time: document.getElementById('event-time').value, location: document.getElementById('event-location').value, description: document.getElementById('event-description').value, status: 'Pending' }); saveCreatedEvents(created); document.getElementById('event-message').className = 'form-message success'; document.getElementById('event-message').textContent = 'Event submitted for admin review.'; createEventForm.reset(); renderMyEvents(); });
    renderMyEvents();
}
