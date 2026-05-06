(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Footer year
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile nav toggle
  const navToggle = $("#navToggle");
  const primaryNav = $("#primaryNav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close nav after clicking any anchor
    $$("a[data-nav]", primaryNav).forEach((a) => {
      a.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Smooth scrolling + offset for sticky header
  const headerHeight = () => {
    const header = document.querySelector(".site-header");
    return header ? header.getBoundingClientRect().height : 72;
  };

  document.addEventListener("click", (e) => {
    const link = e.target && e.target.closest && e.target.closest("a[href^='#']");
    if (!link) return;

    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;

    const target = document.querySelector(hash);
    if (!target) return;

    e.preventDefault();

    const y = target.getBoundingClientRect().top + window.pageYOffset - headerHeight() - 8;
    window.scrollTo({ top: y, behavior: "smooth" });
  });

  // Contact form validation (client-side only)
  const form = $("#contactForm");
  const statusEl = $("#formStatus");

  if (form) {
    const fields = {
      name: $("#name"),
      email: $("#email"),
      service: $("#service"),
      message: $("#message"),
    };

    const showError = (fieldId, message) => {
      const input = fields[fieldId];
      if (!input) return;
      const err = $("[data-error-for='" + fieldId + "']");
      if (err) err.textContent = message;

      input.dataset.invalid = "true";
      input.setAttribute("aria-invalid", "true");
    };

    const clearError = (fieldId) => {
      const input = fields[fieldId];
      if (!input) return;
      const err = $("[data-error-for='" + fieldId + "']");
      if (err) err.textContent = "";

      delete input.dataset.invalid;
      input.removeAttribute("aria-invalid");
    };

    const isValidEmail = (email) => {
      // simple pragmatic email check
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const validate = () => {
      const name = (fields.name?.value || "").trim();
      const email = (fields.email?.value || "").trim();
      const service = fields.service?.value || "";
      const message = (fields.message?.value || "").trim();

      // clear old errors
      Object.keys(fields).forEach((k) => clearError(k));

      let ok = true;

      if (name.length < 2) {
        showError("name", "Please enter your full name (at least 2 characters). ");
        ok = false;
      }

      if (!isValidEmail(email)) {
        showError("email", "Please enter a valid email address.");
        ok = false;
      }

      if (!service) {
        showError("service", "Please choose a service.");
        ok = false;
      }

      if (message.length < 10) {
        showError("message", "Please write a message (at least 10 characters). ");
        ok = false;
      }

      return ok;
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!statusEl) return;

      const ok = validate();
      if (!ok) {
        statusEl.hidden = false;
        statusEl.dataset.state = "error";
        statusEl.textContent = "Please fix the highlighted fields and try again.";
        return;
      }

      statusEl.hidden = false;
      statusEl.dataset.state = "success";
      statusEl.textContent = "Thanks! Your message has been prepared (demo only).";
      form.reset();
      Object.keys(fields).forEach((k) => clearError(k));
    });
  }
})();

