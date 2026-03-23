document.documentElement.classList.add("js");

const siteConfig = {
  phoneDisplay: "+972 50 123 45 67",
  phoneHref: "tel:+972501234567",
  whatsappNumber: "972501234567",
  whatsappIntro: "Здравствуйте. Хочу записаться на консультацию.",
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/"
  },
  videos: {
    mtrsm: "https://www.youtube.com/",
    kinesiology: "https://www.youtube.com/",
    stress: "https://www.youtube.com/"
  }
};

const setText = (selector, value) => {
  document.querySelectorAll(selector).forEach((element) => {
    element.textContent = value;
  });
};

const setLink = (selector, href) => {
  document.querySelectorAll(selector).forEach((element) => {
    element.setAttribute("href", href);
  });
};

const buildWhatsAppLink = (message = siteConfig.whatsappIntro) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;

const initSiteConfig = () => {
  setText("[data-phone-display]", siteConfig.phoneDisplay);
  setLink("[data-phone-link]", siteConfig.phoneHref);
  setLink("[data-whatsapp-link]", buildWhatsAppLink());
  setLink("[data-instagram-link]", siteConfig.social.instagram);
  setLink("[data-facebook-link]", siteConfig.social.facebook);
  setLink("[data-youtube-link]", siteConfig.social.youtube);
  setText("[data-current-year]", String(new Date().getFullYear()));

  document.querySelectorAll("[data-video-link]").forEach((element) => {
    const { videoLink } = element.dataset;
    const href = siteConfig.videos[videoLink] || siteConfig.social.youtube;
    element.setAttribute("href", href);
    element.setAttribute("target", "_blank");
    element.setAttribute("rel", "noreferrer");
  });

  document.querySelectorAll("[data-instagram-link], [data-facebook-link], [data-youtube-link]").forEach((element) => {
    element.setAttribute("target", "_blank");
    element.setAttribute("rel", "noreferrer");
  });
};

const initNavigation = () => {
  const navToggle = document.querySelector(".nav-toggle");
  const body = document.body;
  const page = body.dataset.page;
  const navLinks = document.querySelectorAll(".site-nav a");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (
      (page === "home" && href === "index.html") ||
      (page === "about" && href === "about.html") ||
      (page === "services" && href === "services.html") ||
      (page === "articles" && href === "articles.html") ||
      (page === "contact" && href === "contact.html")
    ) {
      link.classList.add("is-active");
    }
  });

  if (!navToggle) {
    return;
  }

  navToggle.addEventListener("click", () => {
    const isOpen = body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      body.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
};

const initReveal = () => {
  const revealElements = document.querySelectorAll(".reveal");
  const shouldRevealImmediately = (element) => element.getBoundingClientRect().top < window.innerHeight * 0.92;

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -24px 0px"
    }
  );

  revealElements.forEach((element) => {
    if (shouldRevealImmediately(element)) {
      element.classList.add("is-visible");
      return;
    }

    observer.observe(element);
  });
};

const initWhatsAppForm = () => {
  const form = document.querySelector("[data-whatsapp-form]");
  if (!form) {
    return;
  }

  const feedback = form.querySelector("[data-form-feedback]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const topic = String(formData.get("topic") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const text = [
      siteConfig.whatsappIntro,
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      `Запрос: ${topic}`,
      `Сообщение: ${message}`
    ].join("\n");

    if (feedback) {
      feedback.textContent = "Открываю WhatsApp с подготовленным сообщением...";
    }

    window.open(buildWhatsAppLink(text), "_blank", "noopener");
  });
};

document.addEventListener("DOMContentLoaded", () => {
  initSiteConfig();
  initNavigation();
  initReveal();
  initWhatsAppForm();
});
