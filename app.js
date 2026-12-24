const classes = [
  { title: 'Maths practice', room: 'Room B2', start: '11:30' },
  { title: 'English reading', room: 'Library', start: '09:00' },
  { title: 'Science lab', room: 'Lab 1', start: '14:15' },
  { title: 'Computer basics', room: 'Room C4', start: '10:15' }
];

const screenNames = ['home', 'timetable'];

function showScreen(name) {
  if (!screenNames.includes(name)) {
    name = 'home';
  }

  document.querySelectorAll('.screen').forEach(screen => {
    screen.hidden = screen.id !== name + '-screen';
  });

  document.querySelectorAll('.tab[data-screen]').forEach(tab => {
    if (tab.dataset.screen === name) {
      tab.setAttribute('aria-current', 'page');
    } else {
      tab.removeAttribute('aria-current');
    }
  });

  document.title = 'Campus Pocket - ' + name;
}

function renderTimetable() {
  const list = document.getElementById('class-list');

  list.replaceChildren();

  const sortedClasses = [...classes].sort((a, b) => {
    return a.start.localeCompare(b.start);
  });

  sortedClasses.forEach(item => {
    const li = document.createElement('li');

    li.textContent =
      item.start + ' ' + item.title + ' - ' + item.room;

    list.appendChild(li);
  });
}

function screenFromAddress() {
  return location.hash.replace('#', '') || 'home';
}

document.querySelectorAll('.tab[data-screen]').forEach(tab => {
  tab.addEventListener('click', event => {
    event.preventDefault();
    const name = tab.dataset.screen;

    if (screenNames.includes(name)) {
      location.hash = name;
    }
  });
});

window.addEventListener('hashchange', () => {
  showScreen(screenFromAddress());
});

renderTimetable();
showScreen(screenFromAddress());

document.getElementById('status').textContent =
  'App loaded successfully!';
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(() => {
        console.log('Service Worker Registered!');
      })
      .catch(error => {
        console.log('Service Worker Error:', error);
      });
  });
}