/**
 * Sistema de Internacionalización (i18n) – Acapa Hidalgo
 * Selector funcional entre Español (ES) e Inglés (US)
 */
(function() {
  'use strict';

  var translations = {
    es: {
      page_title: "Acapa Hidalgo",
      page_description: "Iniciativa social de apoyos de necesidades básicas y movilidad para adultos mayores en la comunidad rural de Acapa, Tlahuiltepa, en la Sierra Alta de Hidalgo, México.",
      
      hero_aria: "Introducción a ITZAMNA",
      hero_bg_alt: "Adultas mayores de la comunidad de Acapa, Hidalgo",
      hero_logo_alt: "Logo Tribu Metamorfosis",
      hero_badge: "Iniciativa Social Comunitaria",
      hero_subtitle: "Apadrinando a adultos mayores",
      hero_quote: "“Apoyos de necesidades básicas para asistencia a adultos mayores en una de las comunidades de la Sierra Alta del estado de Hidalgo, México.”",
      gofundme_btn: "DONAR EN GOFUNDME",

      proyecto_img_alt: "Entrada a la comunidad de Acapa, el corazón de la Sierra Hidalguense",
      proyecto_caption: "<strong>Acapa, Hidalgo</strong> — Comunidad en el corazón de la Sierra Alta",
      proyecto_eyebrow: "El Proyecto",
      proyecto_title: "Un proyecto que nace para ayudar",
      proyecto_desc: "El proyecto se desarrolla en la comunidad de <strong>Acapa</strong>, perteneciente al municipio de <strong>Tlahuiltepa, Hidalgo</strong>, una localidad rural donde la solidaridad y el arraigo comunitario son el pilar para dignificar la vida de sus habitantes de mayor edad.",
      stat_ubicacion_label: "Ubicación",
      stat_ubicacion_val: "Acapa, Hidalgo",
      stat_ubicacion_sub: "Municipio de Tlahuiltepa",
      stat_altitud_label: "Altitud",
      stat_altitud_val: "1,878 m s.n.m.",
      stat_altitud_sub: "Orografía de montaña",
      stat_poblacion_label: "Población",
      stat_poblacion_val: "≈ 1,000 hab.",
      stat_poblacion_sub: "Habitantes en la comunidad",
      stat_contexto_label: "Contexto",
      stat_contexto_val: "Sierra Alta",
      stat_contexto_sub: "Comunidad rural de Hidalgo",

      realidad_img_alt: "Persona de la tercera edad siendo transportada con esfuerzo físico en la serranía de Acapa",
      realidad_badge_title: "Geografía y vulnerabilidad",
      realidad_badge_desc: "Los senderos escarpados y la falta de equipos ortopédicos obligan a traslados sobrecargados para atender la salud de los mayores.",
      realidad_eyebrow: "Realidad Social",
      realidad_title: "Cuando quienes cuidaron de otros necesitan ser cuidados",
      realidad_lead: "En las comunidades rurales del municipio de Tlahuiltepa existe un alto porcentaje de hogares con jefatura femenina y una importante población de adultos mayores que enfrentan el paso de los años en condiciones de aislamiento geográfico.",
      narrative_1_title: "Vulnerabilidad en la vejez",
      narrative_1_desc: "Muchos adultos mayores se encuentran en situación de vulnerabilidad extrema, careciendo de recursos elementales para atender limitaciones físicas y movilidad cotidiana.",
      narrative_2_title: "Impacto de la migración",
      narrative_2_desc: "El documento del proyecto señala que algunos adultos mayores han sido abandonados por hijos que emigraron a Estados Unidos en busca de empleo, quedando sin redes directas de sustento o acompañamiento en su vejez.",

      region_eyebrow: "Contexto Socioeconómico",
      region_title: "Una región con grandes necesidades",
      region_desc: "La localidad de Acapa y sus alrededores forman parte de una zona hidalguense donde los factores estructurales profundizan la vulnerabilidad de las personas de la tercera edad.",
      pillar_1_title: "Alta marginación",
      pillar_1_desc: "La localidad forma parte de un entorno con índices críticos de rezago y limitadas oportunidades de desarrollo e infraestructura.",
      pillar_2_title: "Pobreza",
      pillar_2_desc: "Carencia de ingresos suficientes para adquirir por cuenta propia aparatos de asistencia médica y movilidad básica.",
      pillar_3_title: "Dispersión poblacional",
      pillar_3_desc: "Viviendas separadas por quebradas y laderas empinadas que complican el traslado, la asistencia médica oportuna y la convivencia.",
      pillar_4_title: "Sierra Hidalguense",
      pillar_4_desc: "Comunidades rurales ubicadas en la Sierra Alta de Hidalgo, con caminos de terracería y difícil acceso a servicios urbanos.",

      articulos_eyebrow: "Artículos Requeridos",
      articulos_title: "Necesidades que pueden cambiar su día a día",
      articulos_desc: "Artículos asistenciales esenciales especificados en el documento del proyecto para devolver la movilidad, el descanso digno y la seguridad a los adultos mayores de Acapa.",
      item_1_qty: "15 unidades",
      item_1_alt: "Silla de ruedas resistente para adulto",
      item_1_name: "Sillas de ruedas",
      item_1_purpose: "Permite a personas con movilidad severamente reducida salir de sus cuartos y desplazarse en su entorno comunitario.",
      cost_label: "Costo unitario",
      cost_unit_each: "MXN c/u",
      item_2_qty: "5 unidades",
      item_2_alt: "Camilla de traslado y descanso médico",
      item_2_name: "Camillas",
      item_2_purpose: "Esenciales para el traslado seguro y digno de personas enfermas o con imposibilidad total de caminar.",
      item_3_qty: "10 unidades",
      item_3_alt: "Caminadora ortopédica para adulto mayor",
      item_3_name: "Caminadoras",
      item_3_purpose: "Brindan estabilidad firme con apoyos ergonómicos para quienes aún pueden dar pasos pero temen caídas graves.",
      item_4_qty: "10 pares",
      item_4_alt: "Pares de muletas ajustables",
      item_4_name: "Pares de muletas",
      item_4_purpose: "Apoyo para recuperación y desplazamiento con descarga de peso en extremidades inferiores.",
      cost_unit_pair: "MXN c/par",
      item_5_qty: "10 unidades",
      item_5_alt: "Bastón ortopédico de apoyo seguro",
      item_5_name: "Bastones",
      item_5_purpose: "Sustituyen los maderos rústicos e improvisados por soportes con gomas antideslizantes seguras en terreno serrano.",
      item_6_qty: "5 unidades",
      item_6_alt: "Tanque de oxígeno medicinal para asistencia respiratoria",
      item_6_name: "Tanques de oxígeno",
      item_6_purpose: "Referenciados en el levantamiento preliminar de necesidades del documento original del proyecto.",
      item_6_ref_label: "Referencia fuente",
      item_6_ref_val: "5 unidades en registro",

      cifra_eyebrow: "Alcance Comunitario",
      cifra_label: "adultos mayores",
      cifra_quote: "“Se estarían impactando a 55 personas de la tercera edad.”",
      cifra_img_alt: "Grupo de adultos mayores reunidos en Acapa, Hidalgo",
      cifra_box_title: "Dinámica con delegados comunitarios",
      cifra_box_desc: "Debido a las características propias de las comunidades rurales de la sierra, el proyecto plantea coordinarse activamente con los delegados comunitarios para que los recursos puedan ser <strong>rotativos</strong> una vez satisfecha la necesidad puntual de una persona o cuando el equipo ya no sea utilizado, garantizando que el beneficio continúe multiplicándose hacia más familias a futuro.",

      impacto_img_alt: "Abuelita de la comunidad de Acapa apoyándose en una vara rústica de madera",
      impacto_quote: "“La posibilidad de volver a moverse también significa recuperar parte de su independencia.”",
      impacto_eyebrow: "Transformación Humana",
      impacto_title: "Más que asistencia, una oportunidad para moverse",
      impacto_lead: "El objetivo fundamental del proyecto es mejorar la calidad de vida de los adultos mayores de Acapa. El documento advierte con claridad que algunos, al no contar con los recursos necesarios para un apoyo ortopédico, terminan postrados en cama.",
      impacto_desc: "El acceso oportuno a estos artículos médicos representa la diferencia entre el confinamiento forzado y la integración a la vida cotidiana:",
      benefit_1_title: "Moverse dentro de sus hogares",
      benefit_1_desc: "Desplazarse entre habitaciones, salir al patio y realizar actividades elementales con mayor estabilidad y sin caídas.",
      benefit_2_title: "Salir a pasear",
      benefit_2_desc: "Retomar el contacto con el pueblo, acudir a la plaza o conversar con sus vecinos, rompiendo el aislamiento prolongado.",
      benefit_3_title: "Contar con mayor autonomía",
      benefit_3_desc: "Disminuir la dependencia absoluta de cuidadores para tareas corporales y traslados elementales del día a día.",
      benefit_4_title: "Bienestar emocional y psicológico",
      benefit_4_desc: "El proyecto destaca que el impacto anímico y psicológico de recobrar la movilidad es especialmente significativo en el adulto mayor.",
      psychological_note: "<strong>Impacto psicológico clave:</strong> La pérdida de movilidad física suele desencadenar tristeza y aislamiento profundo. Recuperar el movimiento revitaliza el ánimo, la dignidad personal y las ganas de convivir.",

      presupuesto_eyebrow: "Transparencia y Recursos",
      presupuesto_title: "El apoyo que hace posible el proyecto",
      presupuesto_desc: "Presentación transparente y estructurada de los montos económicos contemplados en el documento del proyecto para la adquisición de los artículos y su operación logística.",
      budget_main_badge: "Presupuesto de Artículos Asistenciales",
      budget_main_currency: "Monto total documentado",
      budget_main_desc: "Cálculo total destinado directamente a la adquisición de los equipos requeridos: sillas de ruedas, camillas de traslado, caminadoras, pares de muletas y bastones para los adultos mayores.",
      budget_main_clarification: "<strong>Aclaración importante:</strong> Este presupuesto presentado contempla en su totalidad las necesidades descritas de los artículos, pero <strong>no incluye los gastos de transportación</strong> desde la ciudad hasta la región serrana de Tlahuiltepa.",
      budget_sec_badge: "Logística y Traslado a la Sierra",
      budget_sec_currency: "Gastos de operación estimados",
      budget_sec_amount: "Hasta $1,000 USD",
      budget_sec_desc: "El documento del proyecto estima los gastos de operación y transporte terrestre de los equipos e insumos desde los puntos de adquisición urbanos hasta la agreste geografía montañosa de la comunidad de Acapa.",
      budget_sec_sub: "Se presenta de forma independiente para mantener total claridad entre el costo directo de los bienes y los requerimientos logísticos de entrega en campo.",

      futuro_eyebrow: "Sostenibilidad Comunitaria",
      futuro_title: "Un apoyo que puede llegar más lejos",
      futuro_desc: "El objetivo de METAMORFOSIS no es únicamente resolver una necesidad puntual, sino instaurar un modelo solidario de rotación comunitaria que extienda el beneficio a través del tiempo.",
      step_1_title: "Apoyo",
      step_1_desc: "Llegada inicial y entrega de los insumos y aparatos ortopédicos a la comunidad de Acapa.",
      step_2_title: "Uso",
      step_2_desc: "Asignación directa a las personas adultas mayores que presentan necesidades inmediatas de movilidad.",
      step_3_title: "Rotación",
      step_3_desc: "Coordinación con los delegados comunitarios para reasignar los equipos una vez satisfecha la etapa de necesidad.",
      step_4_title: "Mayor impacto",
      step_4_desc: "El equipo continúa en servicio activo en la comunidad, beneficiando progresivamente a más familias con el paso de los años.",
      futuro_explanation: "Mediante el sistema rotativo, cada silla de ruedas, caminadora o camilla se convierte en un bien solidario de uso compartido que preserva la dignidad y el bienestar de los adultos mayores de Acapa generación tras generación.",

      gofundme_sec_title: "Tú también puedes ser parte de este cambio",
      gofundme_sec_text: "Cada aporte nos acerca a devolverle la movilidad y autonomía a 55 adultos mayores en Acapa. Con tu contribución a través de GoFundMe, haces posible la adquisición de los insumos ortopédicos esenciales para poner en marcha este modelo solidario y sostenible.",

      cierre_aria: "Mensaje final de ITZAMNA",
      cierre_img_alt: "Adulto mayor de Acapa en el umbral de su hogar en la sierra",
      cierre_quote: "“Una muestra de amor puede transformar la vida de quienes más lo necesitan.”",
      cierre_tagline: "Apadrinando a adultos mayores"
    },
    en: {
      page_title: "Acapa Hidalgo",
      page_description: "Social initiative providing basic needs and mobility support for elderly adults in the rural community of Acapa, Tlahuiltepa, in the Sierra Alta of Hidalgo, Mexico.",

      hero_aria: "Introduction to ITZAMNA",
      hero_bg_alt: "Elderly women of the community of Acapa, Hidalgo",
      hero_logo_alt: "Tribu Metamorfosis Logo",
      hero_badge: "Community Social Initiative",
      hero_subtitle: "Sponsoring elderly adults",
      hero_quote: "“Basic needs support for the assistance of elderly adults in one of the communities of the Sierra Alta in the state of Hidalgo, Mexico.”",
      gofundme_btn: "DONATE ON GOFUNDME",

      proyecto_img_alt: "Entrance to the community of Acapa, the heart of the Sierra Hidalguense",
      proyecto_caption: "<strong>Acapa, Hidalgo</strong> — Community in the heart of the Sierra Alta",
      proyecto_eyebrow: "The Project",
      proyecto_title: "A project born to help",
      proyecto_desc: "The project takes place in the community of <strong>Acapa</strong>, belonging to the municipality of <strong>Tlahuiltepa, Hidalgo</strong>, a rural locality where solidarity and community roots are the foundation for dignifying the lives of its elderly residents.",
      stat_ubicacion_label: "Location",
      stat_ubicacion_val: "Acapa, Hidalgo",
      stat_ubicacion_sub: "Municipality of Tlahuiltepa",
      stat_altitud_label: "Altitude",
      stat_altitud_val: "1,878 m a.s.l.",
      stat_altitud_sub: "Mountain orography",
      stat_poblacion_label: "Population",
      stat_poblacion_val: "≈ 1,000 inh.",
      stat_poblacion_sub: "Inhabitants in the community",
      stat_contexto_label: "Context",
      stat_contexto_val: "Sierra Alta",
      stat_contexto_sub: "Rural community of Hidalgo",

      realidad_img_alt: "Elderly person being transported with physical effort in the mountains of Acapa",
      realidad_badge_title: "Geography and vulnerability",
      realidad_badge_desc: "Steep trails and the lack of orthopedic equipment force strenuous transport to care for the health of the elderly.",
      realidad_eyebrow: "Social Reality",
      realidad_title: "When those who cared for others need to be cared for",
      realidad_lead: "In the rural communities of the municipality of Tlahuiltepa, there is a high percentage of female-headed households and a significant elderly population facing the passage of time under conditions of geographic isolation.",
      narrative_1_title: "Vulnerability in old age",
      narrative_1_desc: "Many elderly adults find themselves in extreme vulnerability, lacking basic resources to address physical limitations and daily mobility.",
      narrative_2_title: "Impact of migration",
      narrative_2_desc: "The project document indicates that some elderly adults have been left behind by children who migrated to the United States seeking employment, leaving them without direct support networks or companionship in their old age.",

      region_eyebrow: "Socioeconomic Context",
      region_title: "A region with great needs",
      region_desc: "The locality of Acapa and its surrounding areas are part of a region in Hidalgo where structural factors deepen the vulnerability of the elderly.",
      pillar_1_title: "High marginalization",
      pillar_1_desc: "The locality is part of an environment with critical lag indices and limited development and infrastructure opportunities.",
      pillar_2_title: "Poverty",
      pillar_2_desc: "Lack of sufficient income to independently acquire medical assistance devices and basic mobility aids.",
      pillar_3_title: "Population dispersion",
      pillar_3_desc: "Homes separated by ravines and steep slopes that hinder transportation, timely medical assistance, and community interaction.",
      pillar_4_title: "Sierra Hidalguense",
      pillar_4_desc: "Rural communities located in the Sierra Alta of Hidalgo, with unpaved roads and difficult access to urban services.",

      articulos_eyebrow: "Required Items",
      articulos_title: "Needs that can change their daily lives",
      articulos_desc: "Essential assistive items specified in the project document to restore mobility, dignified rest, and safety to the elderly of Acapa.",
      item_1_qty: "15 units",
      item_1_alt: "Sturdy wheelchair for adults",
      item_1_name: "Wheelchairs",
      item_1_purpose: "Enables individuals with severely reduced mobility to leave their rooms and move around their community.",
      cost_label: "Unit cost",
      cost_unit_each: "MXN each",
      item_2_qty: "5 units",
      item_2_alt: "Stretcher for transport and medical rest",
      item_2_name: "Stretchers",
      item_2_purpose: "Essential for the safe and dignified transport of sick individuals or those completely unable to walk.",
      item_3_qty: "10 units",
      item_3_alt: "Orthopedic walker for seniors",
      item_3_name: "Walkers",
      item_3_purpose: "Provides firm stability with ergonomic supports for those who can still walk but fear serious falls.",
      item_4_qty: "10 pairs",
      item_4_alt: "Pairs of adjustable crutches",
      item_4_name: "Pairs of crutches",
      item_4_purpose: "Support for recovery and movement by relieving weight on lower limbs.",
      cost_unit_pair: "MXN/pair",
      item_5_qty: "10 units",
      item_5_alt: "Orthopedic cane for secure support",
      item_5_name: "Walking canes",
      item_5_purpose: "Replaces makeshift rustic wooden sticks with secure supports featuring non-slip rubber tips for mountainous terrain.",
      item_6_qty: "5 units",
      item_6_alt: "Medical oxygen tank for respiratory assistance",
      item_6_name: "Oxygen tanks",
      item_6_purpose: "Referenced in the preliminary needs assessment of the original project document.",
      item_6_ref_label: "Source reference",
      item_6_ref_val: "5 units registered",

      cifra_eyebrow: "Community Reach",
      cifra_label: "elderly adults",
      cifra_quote: "“55 elderly people would be positively impacted.”",
      cifra_img_alt: "Group of elderly adults gathered in Acapa, Hidalgo",
      cifra_box_title: "Dynamics with community delegates",
      cifra_box_desc: "Due to the specific characteristics of rural mountain communities, the project plans to coordinate actively with community delegates so that resources can be <strong>rotational</strong> once an individual's specific need is met or when the equipment is no longer in use, ensuring that the benefit continues multiplying to more families in the future.",

      impacto_img_alt: "Grandmother from the community of Acapa leaning on a rustic wooden stick",
      impacto_quote: "“The possibility of moving again also means regaining part of their independence.”",
      impacto_eyebrow: "Human Transformation",
      impacto_title: "More than assistance, an opportunity to move",
      impacto_lead: "The fundamental goal of the project is to improve the quality of life of the elderly in Acapa. The document clearly warns that some, lacking the necessary resources for orthopedic support, end up bedridden.",
      impacto_desc: "Timely access to these medical items represents the difference between forced confinement and integration into daily life:",
      benefit_1_title: "Moving within their homes",
      benefit_1_desc: "Moving between rooms, going out to the patio, and carrying out essential activities with greater stability and without falls.",
      benefit_2_title: "Going out for a walk",
      benefit_2_desc: "Reconnecting with the town, visiting the town square, or conversing with neighbors, breaking prolonged isolation.",
      benefit_3_title: "Having greater autonomy",
      benefit_3_desc: "Reducing complete dependence on caregivers for personal care and everyday movement.",
      benefit_4_title: "Emotional and psychological well-being",
      benefit_4_desc: "The project highlights that the emotional and psychological impact of regaining mobility is especially significant for the elderly.",
      psychological_note: "<strong>Key psychological impact:</strong> The loss of physical mobility often triggers deep sadness and isolation. Regaining movement revitalizes spirits, personal dignity, and the desire to connect with others.",

      presupuesto_eyebrow: "Transparency and Resources",
      presupuesto_title: "The support that makes the project possible",
      presupuesto_desc: "Transparent and structured presentation of the economic amounts contemplated in the project document for the acquisition of items and logistical operations.",
      budget_main_badge: "Assistive Equipment Budget",
      budget_main_currency: "Total documented amount",
      budget_main_desc: "Total calculation allocated directly to acquiring the required equipment: wheelchairs, transport stretchers, walkers, pairs of crutches, and walking canes for the elderly.",
      budget_main_clarification: "<strong>Important clarification:</strong> This budget fully covers the described needs for the items, but <strong>does not include transportation expenses</strong> from the city to the mountainous region of Tlahuiltepa.",
      budget_sec_badge: "Logistics and Transport to the Sierra",
      budget_sec_currency: "Estimated operational expenses",
      budget_sec_amount: "Up to $1,000 USD",
      budget_sec_desc: "The project document estimates operational and land transport expenses for equipment and supplies from urban purchase points to the rugged mountain geography of the community of Acapa.",
      budget_sec_sub: "Presented independently to maintain complete clarity between the direct cost of goods and the logistical requirements of field delivery.",

      futuro_eyebrow: "Community Sustainability",
      futuro_title: "Support that can reach further",
      futuro_desc: "The goal of METAMORFOSIS is not merely to solve an immediate need, but to establish a solidarity model of community rotation that extends the benefit over time.",
      step_1_title: "Support",
      step_1_desc: "Initial arrival and delivery of orthopedic supplies and devices to the community of Acapa.",
      step_2_title: "Usage",
      step_2_desc: "Direct allocation to elderly individuals with immediate mobility needs.",
      step_3_title: "Rotation",
      step_3_desc: "Coordination with community delegates to reallocate equipment once the period of need has concluded.",
      step_4_title: "Greater impact",
      step_4_desc: "The equipment remains in active service within the community, progressively benefiting more families over the years.",
      futuro_explanation: "Through the rotational system, each wheelchair, walker, or stretcher becomes a shared community asset that preserves the dignity and well-being of the elderly in Acapa generation after generation.",

      gofundme_sec_title: "You too can be part of this change",
      gofundme_sec_text: "Every contribution brings us closer to restoring mobility and autonomy to 55 elderly adults in Acapa. With your contribution through GoFundMe, you make it possible to acquire the essential orthopedic supplies to launch this sustainable community support model.",

      cierre_aria: "Final message from ITZAMNA",
      cierre_img_alt: "Elderly adult from Acapa on the threshold of their mountain home",
      cierre_quote: "“A token of love can transform the lives of those who need it most.”",
      cierre_tagline: "Sponsoring elderly adults"
    }
  };

  function setLanguage(lang) {
    if (!translations[lang]) return;

    // Document language attribute
    document.documentElement.lang = lang;

    // Document title & meta description
    if (translations[lang].page_title) {
      document.title = translations[lang].page_title;
    }
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && translations[lang].page_description) {
      metaDesc.setAttribute('content', translations[lang].page_description);
    }

    // Elements with data-i18n
    var translatables = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < translatables.length; i++) {
      var el = translatables[i];
      var key = el.getAttribute('data-i18n');
      if (translations[lang][key] !== undefined) {
        el.innerHTML = translations[lang][key];
      }
    }

    // Image alt texts with data-i18n-alt
    var altElements = document.querySelectorAll('[data-i18n-alt]');
    for (var j = 0; j < altElements.length; j++) {
      var img = altElements[j];
      var altKey = img.getAttribute('data-i18n-alt');
      if (translations[lang][altKey] !== undefined) {
        img.setAttribute('alt', translations[lang][altKey]);
      }
    }

    // Aria labels with data-i18n-aria
    var ariaElements = document.querySelectorAll('[data-i18n-aria]');
    for (var k = 0; k < ariaElements.length; k++) {
      var ariaEl = ariaElements[k];
      var ariaKey = ariaEl.getAttribute('data-i18n-aria');
      if (translations[lang][ariaKey] !== undefined) {
        ariaEl.setAttribute('aria-label', translations[lang][ariaKey]);
      }
    }

    // Buttons active state
    var buttons = document.querySelectorAll('.lang-btn');
    for (var b = 0; b < buttons.length; b++) {
      var btn = buttons[b];
      var isActive = btn.getAttribute('data-lang') === lang;
      if (isActive) {
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-pressed', 'false');
      }
    }

    // Persist choice in localStorage
    try {
      localStorage.setItem('acapa_preferred_lang', lang);
    } catch (e) {}
  }

  function init() {
    var buttons = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function(e) {
        e.preventDefault();
        var targetLang = this.getAttribute('data-lang');
        setLanguage(targetLang);
      });
    }

    var preferredLang = 'es';
    try {
      preferredLang = localStorage.getItem('acapa_preferred_lang') || 'es';
    } catch (e) {}

    if (preferredLang === 'en') {
      setLanguage('en');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
