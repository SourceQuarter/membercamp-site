// Landing page: sign-up link and EN/ES switcher.
(function () {
  // MemberCamp app sign-up (app.membercamp.com).
  const SIGNUP_URL = "https://app.membercamp.com/sign-up";

  const dict = {
    en: {
      pill: "Now open",
      title: "Memberships for your gym, studio or club.",
      lead: "Track your members, their plans and their payments in one place: who's paid, who's due, who's late. For gyms, yoga and dance studios, martial arts, clubs and coworkings. Record payments by SINPE, cash, card or transfer.",
      cta: "Start free",
      note: "Free plan up to 10 active members. No card needed. Set up in under 30 minutes.",
      f1t: "Your plans and one sign-up link",
      f1d: "Set monthly, yearly or custom plans with your own prices. Share one link and new members request to join.",
      f2t: "Record any payment",
      f2d: "SINPE, cash, card, transfer or other. The member's paid-through date updates right away.",
      f4t: "Know who's active",
      f4d: "Active, due and overdue members, and what you expected vs collected this month.",
      mActive: "Active", mDue: "Due", mOverdue: "Overdue", mPaid: "Paid",
      mRow1: "Monthly", mRow2: "Yearly",
      catsLead: "Built for", cat1: "Gyms", cat2: "Studios", cat3: "Clubs", cat4: "Coworkings",
      plansTitle: "Simple plans",
      plansLead: "Pick by how many active members you have. Change plans any time.",
      perMonth: "/ month",
      navF: "Features", navP: "Plans", navIn: "Sign in",
      p0n: "Free", p0s: "Up to 10 active members", p0x: "No card needed",
      p1n: "Basic", p1s: "Up to 25 active members",
      p2n: "Standard", p2s: "Up to 300 active members"
    },
    es: {
      pill: "Ya disponible",
      title: "Membresías para tu gimnasio, estudio o club.",
      lead: "Llevá tus miembros, sus planes y sus pagos en un solo lugar: quién está al día, quién debe y quién se atrasa. Para gimnasios, yoga, danza, artes marciales, clubes y coworkings. Registrá los pagos por SINPE, efectivo, tarjeta o transferencia.",
      cta: "Empezar gratis",
      note: "Plan gratuito hasta 10 miembros activos. Sin tarjeta. Listo en menos de 30 minutos.",
      f1t: "Tus planes y un solo enlace",
      f1d: "Definí planes mensuales, anuales o personalizados con tus propios precios. Compartí un enlace y los nuevos miembros piden unirse.",
      f2t: "Registrá cualquier pago",
      f2d: "SINPE, efectivo, tarjeta, transferencia u otro. La fecha de pago del miembro se actualiza al momento.",
      f4t: "Sabé quién está activo",
      f4d: "Activos, por vencer y atrasados, y lo esperado vs lo cobrado este mes.",
      mActive: "Activos", mDue: "Por vencer", mOverdue: "Atrasados", mPaid: "Pagado",
      mRow1: "Mensual", mRow2: "Anual",
      catsLead: "Hecho para", cat1: "Gimnasios", cat2: "Estudios", cat3: "Clubes", cat4: "Coworkings",
      plansTitle: "Planes simples",
      plansLead: "Elegí según cuántos miembros activos tenés. Cambiá de plan cuando quieras.",
      perMonth: "/ mes",
      navF: "Funciones", navP: "Planes", navIn: "Entrar",
      p0n: "Gratis", p0s: "Hasta 10 miembros activos", p0x: "Sin tarjeta",
      p1n: "Básico", p1s: "Hasta 25 miembros activos",
      p2n: "Estándar", p2s: "Hasta 300 miembros activos"
    }
  };

  const cta = document.getElementById("cta");
  const btn = document.getElementById("lang");
  cta.href = SIGNUP_URL;

  function setLang(lang) {
    const t = dict[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t[el.dataset.i18n];
    });
    document.documentElement.lang = lang;
    btn.textContent = lang === "es" ? "English" : "Español";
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
