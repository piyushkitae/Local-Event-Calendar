// Admin view reads submitted events saved by the dashboard.
var createdEvents = JSON.parse(localStorage.getItem('lecCreatedEvents') || '[]');
var users = JSON.parse(localStorage.getItem('lecUsers') || '[]');
document.getElementById('admin-total').textContent = 6 + createdEvents.length;
document.getElementById('admin-pending').textContent = createdEvents.filter(function (item) { return item.status === 'Pending'; }).length;
document.getElementById('admin-approved').textContent = 6 + createdEvents.filter(function (item) { return item.status === 'Approved'; }).length;
document.getElementById('admin-users').textContent = users.length;
var adminEvents = document.getElementById('admin-events');
if (createdEvents.length) { adminEvents.innerHTML = createdEvents.map(function (item, index) { return '<article class="my-event"><div><span class="status status-pending">' + item.status + '</span><h3>' + item.title + '</h3><p>' + item.category + ' · ' + item.date + ' · ' + item.location + '</p></div><div class="admin-actions"><button class="approve-button" data-approve="' + index + '">Approve</button><button class="text-button" data-remove="' + index + '">Delete</button></div></article>'; }).join(''); }
adminEvents.querySelectorAll('[data-approve]').forEach(function (button) { button.addEventListener('click', function () { createdEvents[Number(button.dataset.approve)].status = 'Approved'; localStorage.setItem('lecCreatedEvents', JSON.stringify(createdEvents)); window.location.reload(); }); });
adminEvents.querySelectorAll('[data-remove]').forEach(function (button) { button.addEventListener('click', function () { createdEvents.splice(Number(button.dataset.remove), 1); localStorage.setItem('lecCreatedEvents', JSON.stringify(createdEvents)); window.location.reload(); }); });
