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
        btn_works: "Žiūrėti darbus",
        services_tag: "Ką gaminame",
        services_title: "Pagrindinės kryptys",
        services_subtitle: "Nuo interjero baldų iki tvirtų lauko konstrukcijų — kiekvieną projektą pritaikome jūsų erdvei.",
        srv_1_title: "Lofto stiliaus baldai",
        srv_1_desc: "Valgomojo ir darbo stalai, konsolės, kavos staliukai bei stelažai iš medžio masyvo ir kokybiško metalo.",
        srv_2_title: "Laiptai ir turėklai",
        srv_2_desc: "Patikimi metaliniai laiptų karkasai su medžio pakopomis, vidaus ir lauko turėklai bei balkonų aptvėrimai.",
        srv_3_title: "Stoginės, tvoros ir konstrukcijos",
        srv_3_desc: "Automobilių stoginės, tvoros, vartai, varteliai bei kitos ilgaamžės metalo konstrukcijos pagal užsakymą."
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
        btn_works: "View Projects",
        services_tag: "What We Craft",
        services_title: "Core Directions",
        services_subtitle: "From interior furniture to heavy-duty outdoor structures — every piece is tailored to your space.",
        srv_1_title: "Loft-Style Furniture",
        srv_1_desc: "Dining and work desks, consoles, coffee tables, and shelving crafted from solid wood and quality metal.",
        srv_2_title: "Stairs & Railings",
        srv_2_desc: "Durable steel stair frames with wooden treads, indoor and outdoor railings, and balcony guards.",
        srv_3_title: "Canopies, Fences & Structures",
        srv_3_desc: "Carports, fences, gates, wickets, and custom long-lasting steel structures built to order."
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