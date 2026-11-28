// Adds the shared calendar favicon to the authentication pages.
var favicon = document.createElement('link');
favicon.rel = 'icon';
favicon.type = 'image/svg+xml';
favicon.href = 'images/favicon.svg';
document.head.appendChild(favicon);

// Authentication for this project is a browser-only demonstration, not secure login.
function getUsers() { return JSON.parse(localStorage.getItem('lecUsers') || '[]'); }
function saveUsers(users) { localStorage.setItem('lecUsers', JSON.stringify(users)); }

var registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', function (event) {
        event.preventDefault();
        var name = document.getElementById('register-name').value.trim();
        var email = document.getElementById('register-email').value.trim().toLowerCase();
        var password = document.getElementById('register-password').value;
        var message = document.getElementById('register-message');
        var users = getUsers();
        if (users.some(function (user) { return user.email === email; })) { message.textContent = 'An account with this email already exists.'; return; }
        users.push({ name: name, email: email, password: password }); saveUsers(users);
        localStorage.setItem('lecCurrentUser', JSON.stringify({ name: name, email: email }));
        message.className = 'form-message success'; message.textContent = 'Account created. Opening your dashboard...';
        window.setTimeout(function () { window.location.href = 'dashboard.html'; }, 700);
    });
}

var loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', function (event) {
        event.preventDefault();
        var email = document.getElementById('login-email').value.trim().toLowerCase();
        var password = document.getElementById('login-password').value;
        var message = document.getElementById('login-message');
        if (email === 'admin@local.com' && password === 'admin123') { window.location.href = 'admin.html'; return; }
        var user = getUsers().find(function (item) { return item.email === email && item.password === password; });
        if (!user) { message.textContent = 'Email or password is incorrect. Create an account first.'; return; }
        localStorage.setItem('lecCurrentUser', JSON.stringify({ name: user.name, email: user.email }));
        window.location.href = 'dashboard.html';
    });
}
