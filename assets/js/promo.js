/* Open house and enrollment offer notices (December 22, 2026 to February 28, 2027).
   Home: slim bar above the header. Our Schools: one box per school.
   Dates switch by themselves, in Florida time. Remove after February 28, 2027.
   ENABLED = false keeps everything hidden on the public site.
   Local preview only (localhost or file): add ?promo-date=2027-01-05 to the address. */
(function () {
  "use strict";

  var ENABLED = true;
  var START = "2026-12-22";
  var END = "2027-02-28";
  var FORM = "https://docs.google.com/forms/d/e/";
  /* In date order */
  var EVENTS = [
    { id: "es", name: "Education Station", date: "2027-01-16", day: "16", form: FORM + "1FAIpQLSeMu66M_-sOAy9WXq11oWEQwpCvWxr69WaPz6eMdHr_9GR6tw/viewform" },
    { id: "acc", name: "A Children's Carousel", date: "2027-01-23", day: "23", form: FORM + "1FAIpQLScgqP-dQxifYU5XeENq1mHUY-lid-1sDx5vgNj0FPOxmzhpjA/viewform" },
    { id: "ps", name: "Pacesetter Academy", date: "2027-01-30", day: "30", form: FORM + "1FAIpQLSfTyDT6_8xM5A2P5myBnVck6JG66kxd_TXqox4ZHW3ipxaR0g/viewform" }
  ];
  var TEXT = {
    en: {
      region: "Open house announcement", lead: "Open Houses this January", leadOne: "Open House this January",
      all: "at our three schools", at: "at ", and: " and ", see: "See dates",
      month: "JAN", weekday: "SAT", title: "Open House, 10 AM to 12 PM", reserve: "Reserve your spot", tour: "Book a tour",
      small: "*New families only. Conditions apply.", tab: " (opens in a new tab)", offerTitle: "Free May Tuition*", feb: "FEB", last: "LAST DAY",
      event: {
        acc: "Come meet our Carousel family. New families who enroll by February 28 enjoy <strong>no registration fee</strong> and <strong>free May tuition*</strong>.",
        es: "Bring your child and come explore! New families who enroll by February 28 get <strong>free registration</strong> and <strong>free May tuition*</strong>.",
        ps: "See your child's new school in person. New families who enroll by February 28 get <strong>free registration</strong> and <strong>free May tuition*</strong>."
      },
      offer: {
        acc: "A welcome gift for new families: enroll by February 28 and enjoy <strong>no registration fee</strong> too.",
        es: "Ready to join us? New families who enroll by February 28 also get <strong>free registration</strong>.",
        ps: "New families who enroll by February 28 also get <strong>free registration</strong>."
      }
    },
    es: {
      region: "Anuncio de open house", lead: "Open Houses en enero", leadOne: "Open House en enero",
      all: "en nuestros tres colegios", at: "en ", and: " y ", see: "Ver fechas",
      month: "ENE", weekday: "SÁB", title: "Open House, de 10 AM a 12 PM", reserve: "Reserva tu cupo", tour: "Agenda una visita",
      small: "*Solo para familias nuevas. Aplican condiciones.", tab: " (se abre en una pestaña nueva)", offerTitle: "Mayo gratis*", feb: "FEB", last: "ÚLTIMO DÍA",
      event: {
        acc: "Ven a conocer a la familia Carousel. Las familias nuevas que se matriculen hasta el 28 de febrero reciben <strong>inscripción sin costo</strong> y <strong>la mensualidad de mayo gratis*</strong>.",
        es: "¡Trae a tu hijo y ven a explorar! Las familias nuevas que se matriculen hasta el 28 de febrero reciben <strong>inscripción gratis</strong> y <strong>la mensualidad de mayo gratis*</strong>.",
        ps: "Conoce en persona el nuevo colegio de tu hijo. Las familias nuevas que se matriculen hasta el 28 de febrero reciben <strong>inscripción gratis</strong> y <strong>la mensualidad de mayo gratis*</strong>."
      },
      offer: {
        acc: "Un regalo de bienvenida para familias nuevas: matricúlate hasta el 28 de febrero y recibe también <strong>inscripción sin costo</strong>.",
        es: "¿Listos para ser parte del colegio? Las familias nuevas que se matriculen hasta el 28 de febrero reciben también <strong>inscripción gratis</strong>.",
        ps: "Las familias nuevas que se matriculen hasta el 28 de febrero reciben también <strong>inscripción gratis</strong>."
      }
    }
  };

  var local = /^(localhost|127\.0\.0\.1|)$/.test(window.location.hostname);
  var preview = local ? (/[?&]promo-date=(\d{4}-\d{2}-\d{2})/.exec(window.location.search) || [])[1] : null;
  if (!ENABLED && !preview) return;

  function floridaToday() {
    var p = {};
    new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + "-" + p.month + "-" + p.day;
  }
  var today = preview || floridaToday();
  if (today < START || today > END) return;
  var upcoming = EVENTS.filter(function (e) { return today <= e.date; });

  function strings() { return TEXT[document.documentElement.lang === "es" ? "es" : "en"]; }

  function renderBar() {
    var header = document.querySelector(".site-header");
    if (!header || !document.body.classList.contains("page-home") || !upcoming.length) return;
    var s = strings();
    var bar = document.querySelector(".promo-bar");
    if (!bar) {
      bar = document.createElement("aside");
      bar.className = "promo-bar";
      header.parentNode.insertBefore(bar, header);
    }
    var names = upcoming.map(function (e) { return e.name; });
    var where = names.length === EVENTS.length ? s.all : s.at + names.join(s.and);
    bar.setAttribute("aria-label", s.region);
    bar.innerHTML = "<p><strong>" + (names.length > 1 ? s.lead : s.leadOne) + "</strong> " + where + '</p><a href="schools.html">' + s.see + "</a>";
  }

  function renderBoxes() {
    var s = strings();
    EVENTS.forEach(function (e) {
      var article = document.querySelector(".page-schools article#" + e.id);
      var head = article && article.querySelector(".sp__head");
      if (!head) return;
      var isEvent = today <= e.date;
      var tour = article.querySelector(".school-card__actions a.btn--school");
      var href = isEvent ? e.form : tour && tour.href;
      if (!href) return;
      var box = article.querySelector(".promo-box");
      if (!box) {
        box = document.createElement("div");
        box.className = "promo-box";
        head.insertAdjacentElement("afterend", box);
        box.addEventListener("click", function (ev) {
          if (isEvent && ev.target.closest("a") && typeof window.gtag === "function") {
            window.gtag("event", "open_house_click", { school: e.id });
          }
        });
      }
      box.innerHTML =
        '<p class="promo-box__date"><span>' + (isEvent ? s.month : s.feb) + "</span> <b>" + (isEvent ? e.day : "28") + "</b> <span>" + (isEvent ? s.weekday : s.last) + "</span></p>" +
        '<div><h3>' + (isEvent ? s.title : s.offerTitle) + "</h3><p>" + (isEvent ? s.event : s.offer)[e.id] + "</p><small>" + s.small + "</small></div>" +
        '<a class="btn btn--school" data-school="' + e.id + '" href="' + href.replace(/&/g, "&amp;") + '" target="_blank" rel="noopener">' +
        (isEvent ? s.reserve : s.tour) + '<span class="visually-hidden">, ' + e.name + s.tab + "</span></a>";
    });
  }

  function render() { renderBar(); renderBoxes(); }
  render();
  document.addEventListener("beacon:lang", render);
})();
