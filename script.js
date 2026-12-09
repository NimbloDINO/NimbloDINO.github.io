// 1. Apply English or Korean across the page and remember choice
function applyLanguage(lang) {
  try {
    localStorage.setItem('nimblodino_lang', lang);
  } catch (e) {}

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(`'${lang}'`)) {
      btn.classList.add('active');
    }
  });

  document.querySelectorAll('[data-en]').forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (text) el.textContent = text;
  });
}

function setLanguage(evt, lang) {
  applyLanguage(lang);
}

// 2. Initialize Language & Filter Buttons when the page loads
document.addEventListener('DOMContentLoaded', () => {
  // Load saved language
  let savedLang = 'en';
  try {
    savedLang = localStorage.getItem('nimblodino_lang') || 'en';
  } catch (e) {}
  applyLanguage(savedLang);

  // Set up filter buttons (using data-filter and data-category)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('.filter-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const selected = button.getAttribute('data-filter');

      filterItems.forEach(item => {
        const categories = (item.getAttribute('data-category') || '').split(' ');
        if (selected === 'all' || categories.includes(selected)) {
          item.hidden = false;
        } else {
          item.hidden = true;
        }
      });
    });
  });
});
