const translations = {
    lt: {
        page_title: "ArtSteelWorks — Baldai iš medžio ir metalo konstrukcijos",
        nav_services: "Paslaugos",
        nav_portfolio: "Darbai",
        nav_process: "Etapai",
        btn_quote: "Skaičiuoti kainą",
        hero_tag: "Individuali gamyba",
        hero_title: "Medžio masyvo baldai ir metalo konstrukcijos pagal užsakymą",
        hero_subtitle: "Gaminame lofto stiliaus stalus, lentynas, metalinius turėklus, laiptus, stogines ir tvoras pagal jusų matmenis.",
        btn_calc: "Apskaičiuoti kainą",
        btn_works: "Žiūrėti darbus"
    },
    en: {
        page_title: "ArtSteelWorks - Custom Wood & Metal Furniture and Structures",
        nav_services: "Services",
        nav_portfolio: "Portfolio",
        nav_process: "Process",
        btn_quote: "Get a Quote",
        hero_tag: "Custom Manufacturing",
        hero_title: "Custom Solid Wood Furniture and Metal Structures",
        hero_subtitle: "We design and craft loft-style tables, shelving, metal railings, stairs, canopies, and fences tailored to your dimensions.",
        btn_calc: "Calculate Price",
        btn_works: "View Projects"
    }
    
};

const langButtons = document.querySelectorAll('.lang-btn');
const translatableElements = document.querySelectorAll('[data-i18n]');

function setLanguage(lang) {
  // Меняем текст на странице
  translatableElements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // Меняем заголовок вкладки браузера и атрибут lang
  document.title = translations[lang].page_title;
  document.documentElement.lang = lang;

  // Подсвечиваем активную кнопку
  langButtons.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  // Запоминаем выбор языка в браузере
  localStorage.setItem('selectedLang', lang);
}

// Вешаем клик на кнопки LT и EN
langButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.getAttribute('data-lang');
    setLanguage(lang);
  });
});

// При загрузке страницы проверяем, какой язык был выбран ранее (по умолчанию LT)
const savedLang = localStorage.getItem('selectedLang') || 'lt';
setLanguage(savedLang);