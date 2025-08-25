document.addEventListener('DOMContentLoaded', () => {
  // Audio setup
  const audio = document.getElementById('bg-audio');
  if (!audio) {
    console.error("Audio-elementtiä ei löytynyt!");
  } else {
    console.log("Autoplay estetty, odotetaan käyttäjän klikkausta...");
    document.addEventListener('click', () => {
      audio.volume = 0.1; // Hiljainen ääni
      audio.play()
        .then(() => console.log("Audio käynnistyi"))
        .catch(err => console.error("Audio ei käynnistynyt:", err));
    }, { once: true });
  }

  // Emoji-mappi tehtävätyypeille
  const emojiMap = [
    { keywords: ['puu', 'kaada', 'hakkaa', 'choppaa', 'hanki'], emoji: '🪓' },
    { keywords: ['tikku', 'keppi'], emoji: '🪵' },
    { keywords: ['luola', 'cave'], emoji: '🕳️' },
    { keywords: ['seikkailla', 'seikkailu'], emoji: '🧭' }
  ];

  const taskList = document.getElementById('task-list');
  const taskInput = document.getElementById('task-input');
  const addTaskBtn = document.getElementById('add-task');

  // Tarkista ja palauta sopiva emoji tehtävän tekstin perusteella
  function getEmojiForTask(text) {
    const lowerText = text.toLowerCase();
    for (const map of emojiMap) {
      if (map.keywords.some(keyword => lowerText.includes(keyword))) {
        return map.emoji;
      }
    }
    return '😎'; // oletusemoji jos ei löydy mitään
  }

  // Lisää tehtävä listaan
  function addTask() {
    const taskText = taskInput.value.trim();
    if (!taskText) return;

    const emoji = getEmojiForTask(taskText);
    const li = document.createElement('li');
    li.textContent = taskText;
    li.prepend(document.createTextNode(emoji + ' '));

    // Klikkaamalla tehtävää merkitään tehdyksi tai pois
    li.addEventListener('click', () => {
      li.classList.toggle('done');
    });

    taskList.appendChild(li);
    taskInput.value = '';
  }

  addTaskBtn.addEventListener('click', addTask);
  taskInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      addTask();
    }
  });
});
