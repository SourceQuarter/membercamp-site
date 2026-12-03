// Landing page: sign-up link and EN/ES switcher.
(function () {
  // MemberCamp app sign-up (app.membercamp.com).
  const SIGNUP_URL = "https://app.membercamp.com/sign-up";

  const dict = {
    en: {
      navF: "Features", navP: "Plans", navIn: "Sign in",
      pill: "Now open",
      titleHl: "Membership software", titleRest: "for your gym, studio or club.",
      tag1: "Members", tag2: "Payments", tag3: "Classes", tag4: "Calendar", tag5: "Reports", tag6: "Custom", tag7: "Customer portal",
      lead: "Software to track your members, their plans and their payments in one place: who's paid, who's due, who's late. For gyms, yoga and dance studios, martial arts, clubs and coworkings. Record payments by SINPE, cash, card or transfer.",
      cta: "Start free",
      note: "Free plan up to 10 active members. No card needed. Set up in under 30 minutes.",
      indTitle: "Made for how you run your business",
      featTitle: "Everything in one place",
      ind1t: "Personal trainers", ind1d: "Session packs and monthly plans for every client.",
      ind2t: "Pilates", ind2d: "Monthly unlimited plans, class packs and simple sign-up for new students.",
      ind3t: "Pole dance", ind3d: "Plans per style, term fees and a clear list of who has paid this month.",
      ind4t: "Clubs", ind4d: "Annual dues and monthly fees for members, with one list to follow up.",
      ind5t: "Boxing", ind5d: "Class packs, monthly plans and drop-in sessions for boxing students.",
      ind6t: "Functional training", ind6d: "Class passes, monthly memberships and drop-in visits for group workouts.",
      ind7t: "Yoga", ind7d: "Unlimited monthly plans and class packs for yoga students.",
      ind8t: "Dance studios", ind8d: "Term fees, drop-in passes and one list of who has paid.",
      ind9t: "Fitness studios", ind9d: "Class passes and monthly memberships for group workouts.",
      ind10t: "Gyms", ind10d: "Memberships, paid-through dates and overdue lists for every member.",
      ind11t: "Martial arts", ind11d: "Monthly plans by age group, belt exam fees and family memberships.",
      catsLead: "Built for",
      cat1: "Gyms", cat2: "Yoga and pilates", cat3: "Dance studios", cat4: "Martial arts", cat5: "Clubs", cat6: "Coworkings",
      fAt: "Every member, one list",
      fAd: "See who's active, due or overdue at a glance. Each member's status follows their paid-through date, so the list stays current without manual updates.",
      fA1: "Search and filter by status",
      fA2: "Payment history, plan and notes on each member",
      fA3: "Import and export members as CSV",
      fBt: "Plans you define",
      fBd: "Create monthly, yearly or every-N-days plans with your own prices, sign-up fees and visibility. Change a member's plan whenever they upgrade or downgrade.",
      fB1: "Monthly, yearly or custom interval",
      fB2: "Optional sign-up fee",
      fB3: "Plan changes apply to future payments only",
      fCt: "Record any payment",
      fCd: "Log each payment with its method and date. The member's paid-through date moves forward by the plan's interval, and every change is kept in an audit log.",
      fC1: "SINPE, cash, card, transfer or other",
      fC2: "Void a payment if it was recorded by mistake",
      fC3: "Expected vs collected for the month",
      fDt: "One sign-up link",
      fDd: "Share a sign-up page for your gym. New members choose a plan and request to join. You approve them, then record their first payment.",
      fD1: "Public page with your gym's name and plans",
      fD2: "New members start as pending until approved",
      fD3: "Set your own sign-up URL in settings",
      fEt: "Know where the money is",
      fEd: "The overview shows active members, who is due this week, overdue members with the amount owed, and what you collected compared with what you expected.",
      fE1: "Active, due and overdue counts",
      fE2: "Expected vs collected this month",
      fE3: "New and canceled members this month",
      plansTitle: "Simple plans",
      plansLead: "Pick by how many active members you have. Change plans any time.",
      perMonth: "/ month",
      p0n: "Starter", p0s: "Up to 10 active members", p0x: "No card needed",
      p1n: "Standard", p1s: "Up to 25 active members",
      p2n: "Complete", p2s: "Up to 300 active members",
      faqTitle: "Questions",
      q1: "Do my members pay through MemberCamp?",
      a1: "No. Members pay you directly by SINPE, cash, card or transfer. You record each payment in MemberCamp, and it updates their status.",
      q2: "Do I need a card to start?",
      a2: "No. The Starter plan is free for up to 10 active members, and you don't enter a card to use it.",
      q3: "How long does setup take?",
      a3: "We designed setup to take about 10 minutes: name your gym, create your plans, and share your sign-up link.",
      q4: "Can I change my MemberCamp plan later?",
      a4: "Yes. You can change your plan at any time."
    },
    es: {
      navF: "Funciones", navP: "Precios", navIn: "Entrar",
      pill: "Ya disponible",
      titleHl: "Software de gestión de membresías", titleRest: "",
      tag1: "Miembros", tag2: "Pagos", tag3: "Clases", tag4: "Calendario", tag5: "Informes", tag6: "Personalizado", tag7: "Portal de clientes",
      lead: "Gestiona las membresías, pagos, reservas y programación de tu studio, club, gimnasio o negocio de una manera fácil.",
      cta: "Empezar gratis",
      note: "Plan gratuito hasta 10 miembros activos. Sin tarjeta. Onboarding y migraciones gratis.",
      indTitle: "Hecho para la forma en que manejás tu negocio",
      featTitle: "Todo en un solo lugar",
      ind1t: "Entrenadores personales", ind1d: "Paquetes de sesiones y planes mensuales para cada cliente.",
      ind2t: "Pilates", ind2d: "Planes mensuales ilimitados, paquetes de clases e inscripción simple para nuevos alumnos.",
      ind3t: "Pole dance", ind3d: "Planes por estilo, cuotas de término y una lista clara de quién pagó este mes.",
      ind4t: "Clubes", ind4d: "Cuotas anuales y mensuales de los miembros, con una sola lista para dar seguimiento.",
      ind5t: "Boxeo", ind5d: "Paquetes de clases, planes mensuales y sesiones sueltas para alumnos de boxeo.",
      ind6t: "Entrenamiento funcional", ind6d: "Pases de clase, membresías mensuales y visitas sueltas para entrenamientos grupales.",
      ind7t: "Yoga", ind7d: "Planes mensuales ilimitados y paquetes de clases para alumnos de yoga.",
      ind8t: "Estudios de baile", ind8d: "Cuotas de término, pases por clase y una sola lista de quién pagó.",
      ind9t: "Estudios de fitness", ind9d: "Pases de clase y membresías mensuales para entrenamientos grupales.",
      ind10t: "Gimnasios", ind10d: "Membresías, fechas de pago y listas de atrasados para cada miembro.",
      ind11t: "Artes marciales", ind11d: "Planes mensuales por grupo de edad, cuotas de exámenes de cinta y membresías familiares.",
      catsLead: "Hecho para",
      cat1: "Gimnasios", cat2: "Yoga y pilates", cat3: "Estudios de danza", cat4: "Artes marciales", cat5: "Clubes", cat6: "Coworkings",
      fAt: "Cada miembro, en una sola lista",
      fAd: "Mirá de un vistazo quién está activo, por vencer o atrasado. El estado de cada miembro sigue su fecha de pago, así la lista se mantiene al día sin ajustes manuales.",
      fA1: "Buscá y filtrá por estado",
      fA2: "Historial de pagos, plan y notas de cada miembro",
      fA3: "Importá y exportá miembros en CSV",
      fBt: "Planes a tu medida",
      fBd: "Creá planes mensuales, anuales o cada N días, con tus precios, cuotas de inscripción y visibilidad. Cambiá el plan de un miembro cuando suba o baje.",
      fB1: "Mensual, anual o intervalo personalizado",
      fB2: "Cuota de inscripción opcional",
      fB3: "Los cambios de plan aplican solo a los pagos futuros",
      fCt: "Registrá cualquier pago",
      fCd: "Anotá cada pago con su método y fecha. La fecha de pago del miembro avanza según el intervalo del plan, y cada cambio queda en un registro de auditoría.",
      fC1: "SINPE, efectivo, tarjeta, transferencia u otro",
      fC2: "Anulá un pago si se registró por error",
      fC3: "Lo esperado vs lo cobrado del mes",
      fDt: "Un solo enlace de inscripción",
      fDd: "Compartí una página de inscripción para tu gimnasio. Los nuevos miembros eligen un plan y piden unirse. Vos los aprobás y registrás su primer pago.",
      fD1: "Página pública con el nombre de tu gimnasio y tus planes",
      fD2: "Los nuevos miembros quedan pendientes hasta ser aprobados",
      fD3: "Configurá tu propio enlace de inscripción",
      fEt: "Sabé dónde está el dinero",
      fEd: "El resumen muestra los miembros activos, quién vence esta semana, los atrasados con el monto adeudado, y lo cobrado comparado con lo esperado.",
      fE1: "Contadores de activos, por vencer y atrasados",
      fE2: "Lo esperado vs lo cobrado este mes",
      fE3: "Miembros nuevos y cancelados este mes",
      plansTitle: "Precios",
      plansLead: "Elegí según cuántos miembros activos tenés. Cambiá de plan cuando quieras.",
      perMonth: "/ mes",
      p0n: "Plan Inicial", p0s: "Hasta 10 miembros activos", p0x: "Sin tarjeta",
      p1n: "Plan Estándar", p1s: "Hasta 25 miembros activos",
      p2n: "Plan Completo", p2s: "Hasta 300 miembros activos",
      faqTitle: "Preguntas",
      q1: "¿Mis miembros pagan a través de MemberCamp?",
      a1: "No. Tus miembros te pagan directamente por SINPE, efectivo, tarjeta o transferencia. Vos registrás cada pago en MemberCamp y se actualiza su estado.",
      q2: "¿Necesito tarjeta para empezar?",
      a2: "No. El Plan Inicial es gratis hasta 10 miembros activos, y no necesitás ingresar una tarjeta para usarlo.",
      q3: "¿Cuánto tarda la configuración?",
      a3: "Diseñamos la configuración para tardar unos 10 minutos: poné el nombre de tu gimnasio, creá tus planes y compartí tu enlace de inscripción.",
      q4: "¿Puedo cambiar de plan más adelante?",
      a4: "Sí. Podés cambiar de plan cuando quieras."
    }
  };

  const cta = document.getElementById("cta");
  const btn = document.getElementById("lang");
  cta.href = SIGNUP_URL;

  function setLang(lang) {
    const t = dict[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (t[el.dataset.i18n] !== undefined) el.textContent = t[el.dataset.i18n];
    });
    document.documentElement.lang = lang;
    btn.textContent = lang === "es" ? "Switch to English" : "Cambiar a español";
    document.querySelectorAll(".industry-card").forEach((a) => {
      a.href = lang === "es" ? a.dataset.es : a.dataset.en;
    });
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  btn.addEventListener("click", () => {
    setLang(document.documentElement.lang === "es" ? "en" : "es");
  });

  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  const useSpanish = saved === "es" || (!saved && navigator.language.startsWith("es"));
  setLang(useSpanish ? "es" : "en");
})();
