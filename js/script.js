const form = document.getElementById('guestForm');
const messageList = document.getElementById('messageList');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const message = document.getElementById('message').value.trim();

  const listItem = document.createElement('li');

  listItem.className = 'list-group-item';

  listItem.innerHTML = `
        <h5>${name}</h5>
        <p class="mb-0">${message}</p>
    `;

  messageList.prepend(listItem);

  form.reset();
});
