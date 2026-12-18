/* Beacon Schools: single source of school facts (from BRIEF.md).
   Translatable fields live in `es` inside each school. Anything unconfirmed
   carries a `pending` note that the UI renders as a PENDING chip. */
window.BEACON = {
  schools: [
    {
      id: "acc",
      name: "A Children's Carousel",
      shortName: "Carousel",
      city: "Weston",
      address: "1051 Shotgun Rd, Weston, FL 33326",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=1051+Shotgun+Rd%2C+Weston%2C+FL+33326",
      phone: "(954) 424-1898",
      tel: "+19544241898",
      email: "info@achildrenscarousel.com",
      website: "https://achildrenscarousel.com",
      tagline: "Bright Minds. Messy Hands. Warm Hearts.",
      years: "30+ years in Weston",
      yearsPending: null,
      agesSummary: "Infants through VPK",
      ages: ["Infants", "Toddlers", "Preschool", "Pre-K", "VPK"],
      hours: "8:30 AM to 5:30 PM, before care from 7:00 AM",
      hoursPending: null,
      approach: "Thematic, hands-on learning inspired by HighScope active learning, with a focus on school readiness.",
      included: ["Robotics", "Cooking", "Music", "PE"],
      includedPending: null,
      signatureSpaces: ["Carousel City, a pretend-play town", "Music Garden"],
      results: "Highest VPK Scores in the Area",
      valueAdd: "Children arrive at kindergarten confident and ready, learning through play and experiments, in small groups with a warm family feel.",
      accreditation: "Cognia accredited",
      director: "Rebecca Moss",
      directorPending: null,
      keyFacts: ["Cognia accredited", "Highest VPK Scores in the Area", "Robotics, cooking, music and PE included"],
      tourUrl: "https://live.childcarecrm.com/forms/tour-booking/chooser?customerId=e3197e06ee9a0fc7b690fb9399ea4a49&formId=b42a0ab3-0e2f-443b-ba55-bed7e2c55200",
      contactUrl: "https://live.childcarecrm.com/portal/index.php?formId=e3197e06ee9a0fc7b690fb9399ea4a49&webForm=d9f21267-fdaf-45d9-9096-c22c9fb02dfd",
      color: "#db4c22",
      colorText: "#B53A15",
      logo: { horizontal: "assets/img/schools/acc-horizontal.webp", mark: "assets/img/schools/acc-circle.webp", onDark: null },
      mapPosition: { x: 39.32, y: 55.02 },
      es: {
        years: "Más de 30 años en Weston",
        agesSummary: "De bebés a VPK",
        ages: ["Bebés", "Toddlers", "Preescolar", "Pre-K", "VPK"],
        hours: "8:30 AM a 5:30 PM, cuidado temprano desde las 7:00 AM",
        approach: "Aprendizaje práctico por temas, inspirado en el aprendizaje activo de HighScope, con foco en la preparación para el kínder.",
        included: ["Robótica", "Cocina", "Música", "Educación física"],
        signatureSpaces: ["Carousel City, un pueblo para el juego simbólico", "Music Garden"],
        results: "Los mejores puntajes VPK de la zona",
        valueAdd: "Los niños llegan al kínder seguros y preparados, aprendiendo con juegos y experimentos, en grupos pequeños y con un ambiente familiar.",
        accreditation: "Acreditado por Cognia",
        keyFacts: ["Acreditado por Cognia", "Los mejores puntajes VPK de la zona", "Robótica, cocina, música y educación física incluidas"]
      }
    },
    {
      id: "es",
      name: "Education Station",
      shortName: "Education Station",
      city: "Lighthouse Point",
      address: "2458 N Federal Hwy, Lighthouse Point, FL 33064",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=2458+N+Federal+Hwy%2C+Lighthouse+Point%2C+FL+33064",
      phone: "(954) 782-2226",
      tel: "+19547822226",
      email: "espreschool@outlook.com",
      website: "https://edustationpreschool.com",
      tagline: "Growing curious minds, building bright futures.",
      years: "20+ years in Lighthouse Point",
      foundedYear: 2006,
      foundingDate: "2006-02-27",
      yearsPending: null,
      agesSummary: "Toddlers through 5th Grade",
      ages: ["Toddlers (from 1 year)", "Two-Year-Olds", "Preschool", "VPK", "Elementary K to 5th grade", "After School (enrolled students)", "Summer Program"],
      hours: "7:30 AM to 5:30 PM",
      hoursPending: null,
      approach: "Preschool inspired by HighScope active learning. Elementary with the HMH curriculum and MAP Growth assessment.",
      included: ["Music", "PE", "Playground", "Art and creativity", "Robotics", "Cooking"],
      includedPending: null,
      signatureSpaces: ["Playground"],
      results: null,
      valueAdd: "Continuity from the toddler years through 5th grade without changing schools, in a diverse, open-minded community that celebrates creativity, art and music.",
      accreditation: null,
      director: "Tina Sokol",
      directorPending: null,
      keyFacts: ["One school from toddler years through 5th grade", "Elementary with HMH curriculum and MAP Growth", "Music, PE, art and creativity every week"],
      tourUrl: "https://live.childcarecrm.com/forms/tour-booking/chooser?customerId=e3197e06ee9a0fc7b690fb9399ea4a49&formId=4eb86c61-1e99-4d7f-8c7e-91dc2af0ef0f",
      contactUrl: "https://live.childcarecrm.com/portal/index.php?formId=e3197e06ee9a0fc7b690fb9399ea4a49&webForm=7fe19dcc-c9f3-42f0-8506-e458cdc99864",
      color: "#504e76",
      colorText: "#504e76",
      logo: { horizontal: "assets/img/schools/es-horizontal.webp", mark: "assets/img/schools/es-color.webp", onDark: null },
      mapPosition: { x: 72.42, y: 17.21 },
      es: {
        years: "Más de 20 años en Lighthouse Point",
        agesSummary: "De toddlers a 5.º grado",
        ages: ["Toddlers (desde 1 año)", "Niños de dos años", "Preescolar", "VPK", "Elementary de kínder a 5.º grado", "After School (estudiantes inscritos)", "Programa de verano"],
        hours: "7:30 AM a 5:30 PM",
        approach: "Preescolar inspirado en el aprendizaje activo de HighScope. Elementary con el currículo HMH y la evaluación MAP Growth.",
        included: ["Música", "Educación física", "Parque", "Arte y creatividad", "Robótica", "Cocina"],
        signatureSpaces: ["Parque"],
        valueAdd: "Continuidad desde los años de toddler hasta 5.º grado sin cambiar de colegio, en una comunidad diversa y abierta que celebra la creatividad, el arte y la música.",
        keyFacts: ["Un mismo colegio desde toddler hasta 5.º grado", "Elementary con currículo HMH y MAP Growth", "Música, educación física, arte y creatividad cada semana"]
      }
    },
    {
      id: "ps",
      name: "Pacesetter Academy",
      shortName: "Pacesetter",
      city: "Miramar",
      address: "10950 Pembroke Rd, Miramar, FL 33025",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=10950+Pembroke+Rd%2C+Miramar%2C+FL+33025",
      phone: "(954) 441-4488",
      tel: "+19544414488",
      email: "info@pacesetteracademy.com",
      website: "https://pacesetteracademy.com",
      tagline: "Learning at their own pace.",
      years: "Since 2012 in Miramar",
      foundedYear: 2012,
      yearsPending: null,
      agesSummary: "Infants through VPK, After Care through age 10",
      ages: ["Infants", "Ones and Twos", "Threes and Fours", "VPK", "After Care (ages 5 to 10)"],
      hours: "7:00 AM to 6:30 PM",
      hoursPending: null,
      approach: "Active learning inspired by HighScope.",
      included: ["Breakfast", "Lunch", "Afternoon snack", "PE", "Weekly music"],
      includedPending: null,
      signatureSpaces: ["On-site swimming pool", "Indoor gym", "Library", "Two playgrounds", "Dance"],
      results: null,
      valueAdd: "Peace of mind for working families. Children learn, explore and grow throughout the day, with breakfast, lunch and an afternoon snack provided.",
      accreditation: null,
      director: "Daniela Guerrero",
      directorPending: null,
      keyFacts: ["Designed with working families in mind", "Breakfast, lunch, afternoon snack, PE and weekly music included", "On-site pool, indoor gym and two playgrounds"],
      tourUrl: "https://live.childcarecrm.com/forms/tour-booking/chooser?customerId=e3197e06ee9a0fc7b690fb9399ea4a49&formId=3de49abb-7100-47b9-bdc6-56f79cdf6717",
      contactUrl: "https://live.childcarecrm.com/portal/index.php?formId=e3197e06ee9a0fc7b690fb9399ea4a49&webForm=6286c46f-0de9-4295-8a94-aa2d53c5c97e",
      color: "#17b58d",
      colorText: "#0F7A60",
      logo: { horizontal: "assets/img/schools/ps-horizontal.webp", mark: "assets/img/schools/ps-vertical.webp", onDark: "assets/img/schools/ps-horizontal-white.webp" },
      mapPosition: { x: 47.42, y: 82.7 },
      es: {
        years: "Desde 2012 en Miramar",
        agesSummary: "De bebés a VPK, After Care hasta los 10 años",
        ages: ["Bebés", "Niños de uno y dos años", "Niños de tres y cuatro años", "VPK", "After Care (de 5 a 10 años)"],
        hours: "7:00 AM a 6:30 PM",
        approach: "Aprendizaje activo inspirado en HighScope.",
        included: ["Desayuno", "Almuerzo", "Merienda de la tarde", "Educación física", "Música semanal"],
        signatureSpaces: ["Piscina en el colegio", "Gimnasio cubierto", "Biblioteca", "Dos parques", "Danza"],
        valueAdd: "Tranquilidad para las familias que trabajan. Los niños aprenden, exploran y crecen a lo largo del día, con desayuno, almuerzo y merienda de la tarde incluidos.",
        keyFacts: ["Pensado para las familias que trabajan", "Desayuno, almuerzo, merienda, educación física y música semanal incluidos", "Piscina, gimnasio cubierto y dos parques"]
      }
    }
  ],

  /* Testimonials. Real entries go here; the ribbon tops each school up to 3
     with PENDING placeholders and interleaves acc, es, ps.
     Shape: { school: 'acc', quote: '', name: '', source: '' }
     Add `pending: true` to show an entry but keep it flagged as PENDING
     (for example, a review waiting for approval).
     Example:
     { school: 'acc', quote: 'Our daughter loves Carousel City.', name: 'Maria G.', source: 'Google review' } */
  testimonials: [
    { school: 'acc', quote: 'This place couldn\u2019t have prepared our son for Kindergarten and beyond any better. We love and miss ACC so much.', name: 'Chris C.', source: 'Facebook review' },
    { school: 'acc', quote: 'Great school and caring teachers. Never once have I had a 2nd thought about leaving my son there and he LOVES going every morning. Couldn\u2019t have asked for better.', name: 'Jennifer S.', source: 'Facebook review' },
    { school: 'acc', quote: 'The sweet way that you are taking care of all your babies and kids. The security is a plus! Nothing more important for us that know they are safe.', name: 'Iris V.', source: 'Facebook review' },
    { school: 'ps', quote: 'The staff is very attentive to the children\u2019s various needs, they have lots of events involving the families as well.', name: 'Pamela D.', source: 'Parent, Pacesetter website' },
    { school: 'ps', quote: 'My daughter started here when she was a one year old and it has been a great experience since then.', name: 'Zaily J.', source: 'Parent, Pacesetter website' },
    { school: 'ps', quote: 'Highly recommend to any family looking for a trustworthy and nurturing daycare!', name: 'Janet C.', source: 'Google review' },
    { school: 'es', quote: 'My child is happy, excited, and genuinely looks forward to going to school every day, and as a parent, that means everything to me.', name: 'Danielle S.', source: 'Google review' },
    { school: 'es', quote: 'The teachers have always provided a loving, nurturing, and supportive environment that has helped him build confidence, social skills, and a love of learning.', name: 'Heather S.', source: 'Google review' },
    { school: 'es', quote: 'It gives me such peace of mind knowing that she is in such a loving and supportive environment while I\u2019m away from her.', name: 'Daniela M.', source: 'Google review' }
  ]
};

/* Home hero slideshow. To add a photo: drop the file in assets/img/photos/
   and add one line below. Order here = order on screen. Every photo comes from
   exactly one school. Fields:
   - code: the photo slot code (G-01...). The file is assets/img/photos/<code>.jpg
     (the site loads the .webp made by tools/optimizar_imagenes.py).
   - src: path to the photo (.webp; landscape or portrait, it is cropped to fit).
   - alt: what the photo shows, in English, naming the school (plain text or an i18n key).
   - es: { alt: "..." } optional Spanish alt text.
   - note: the "Ideal photo" review note, starting with code and school (hidden with "Show review notes").
   - school: "acc", "es" or "ps". Shows the school badge (logo, name and city).
   - position: crop focus, CSS object-position like "60% 50%" (optional).
   - video: path to a short muted MP4 (optional); src is then its poster.
   The first slide is also written in index.html so the page works without JS. */
window.BEACON.heroSlides = [
  { code: "g-01", src: "assets/img/photos/g-01.webp", alt: "home.hero.slide.g01.alt", note: "home.hero.slide.g01.note", school: "acc" },
  { code: "g-03", src: "assets/img/photos/g-03.webp", alt: "home.hero.slide.g03.alt", note: "home.hero.slide.g03.note", school: "es" },
  { code: "g-05", src: "assets/img/photos/g-05.webp", alt: "home.hero.slide.g05.alt", note: "home.hero.slide.g05.note", school: "ps" },
  { code: "g-02", src: "assets/img/photos/g-02.webp", alt: "home.hero.slide.g02.alt", note: "home.hero.slide.g02.note", school: "acc" },
  { code: "g-04", src: "assets/img/photos/g-04.webp", alt: "home.hero.slide.g04.alt", note: "home.hero.slide.g04.note", school: "es" },
  { code: "g-06", src: "assets/img/photos/g-06.webp", alt: "home.hero.slide.g06.alt", note: "home.hero.slide.g06.note", school: "ps" },
  { code: "g-16", src: "assets/img/photos/g-16.webp", alt: "home.hero.slide.g16.alt", note: "home.hero.slide.g16.note", school: "acc" },
  { code: "g-17", src: "assets/img/photos/g-17.webp", alt: "home.hero.slide.g17.alt", note: "home.hero.slide.g17.note", school: "es" },
  { code: "g-18", src: "assets/img/photos/g-18.webp", alt: "home.hero.slide.g18.alt", note: "home.hero.slide.g18.note", school: "ps" }
];
