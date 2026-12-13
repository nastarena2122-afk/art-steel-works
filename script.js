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
        srv_3_desc: "Automobilių stoginės, tvoros, vartai, varteliai bei kitos ilgaamžės metalo konstrukcijos pagal užsakymą.",
        port_tag: "Mūsų darbai",
        port_title: "Įgyvendinti projektai",
        port_subtitle: "Pasirinkite kategoriją, kad peržiūrėtumėte baldų, laiptų ir lauko konstrukcijų pavyzdžius.",
        filter_all: "Visi darbai",
        filter_furniture: "Baldai",
        filter_stairs: "Laiptai ir turėklai",
        filter_outdoor: "Stoginės ir tvoros",
        badge_furniture: "Baldai",
        badge_stairs: "Laiptai ir turėklai",
        badge_outdoor: "Stoginės ir tvoros",
        proj_1_title: "Ąžuolinis valgomojo stalas „Loft“",
        proj_1_desc: "Natūralaus ąžuolo stalviršis su matiniu laku ir milteliniu būdu dažytu plieno rėmu. 220 × 95 cm.",
        proj_2_title: "Metalinis laiptų karkasas su uosio pakopomis",
        proj_2_desc: "Tvirta centrinė sija, juodo metalo turėklai ir trijų sluoksnių laku dengtos medžio pakopos.",
        proj_3_title: "Stoginė automobiliui prie namo",
        proj_3_desc: "Cinkuotas ir dažytas plieno karkasas, atsparus korozijai ir sniego apkrovoms. 6,0 × 3,5 m.",
        proj_4_title: "Knygų ir dekoro stelažas",
        proj_4_desc: "Plieno profilio konstrukcija su šilto atspalvio medžio lentynomis svetainei arba biurui.",
        proj_5_title: "Minimalistiniai terasos ir balkono turėklai",
        proj_5_desc: "Vertikalūs metalo strypai su antikorozine danga ir tiksliu suvirinimo siūlių apdirbimu.",
        proj_6_title: "Segmentinė metalo tvora ir kiemo vartai",
        proj_6_desc: "Individualiai pagaminti vartai, varteliai ir tvoros sekcijos pagal sklypo išmatavimus."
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
        srv_3_desc: "Carports, fences, gates, wickets, and custom long-lasting steel structures built to order.",
        port_tag: "Our Work",
        port_title: "Completed Projects",
        port_subtitle: "Select a category to explore custom furniture, staircases, and outdoor metal structures.",
        filter_all: "All Projects",
        filter_furniture: "Furniture",
        filter_stairs: "Stairs & Railings",
        filter_outdoor: "Canopies & Fences",
        badge_furniture: "Furniture",
        badge_stairs: "Stairs & Railings",
        badge_outdoor: "Canopies & Fences",
        proj_1_title: "Oak Dining Table “Loft”",
        proj_1_desc: "Natural oak tabletop with matte lacquer finish and powder-coated steel frame. 220 × 95 cm.",
        proj_2_title: "Steel Stair Frame with Ash Treads",
        proj_2_desc: "Heavy-duty central stringer, black steel railings, and three-coat lacquered wooden treads.",
        proj_3_title: "Residential Steel Carport",
        proj_3_desc: "Galvanized and painted steel frame built to withstand corrosion and snow loads. 6.0 × 3.5 m.",
        proj_4_title: "Steel & Wood Bookshelf",
        proj_4_desc: "Minimalist steel profile frame with warm solid wood shelves for living rooms or offices.",
        proj_5_title: "Minimalist Terrace & Balcony Railings",
        proj_5_desc: "Vertical steel bars with anti-corrosion coating and clean ground welds.",
        proj_6_title: "Sectional Metal Fence & Driveway Gate",
        proj_6_desc: "Custom-built gates, wickets, and fence panels tailored to your property dimensions."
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

// Фильтрация карточек портфолио
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    portfolioCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});