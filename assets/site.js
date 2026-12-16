/* ==========================================================================
   Language switch + small page behaviour. No dependencies.
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "mo-lang";
  var page = document.body.getAttribute("data-page") || "site";
  var dict = (window.MO_I18N && window.MO_I18N[page]) || {};

  function pick(lang) {
    // English lives in the HTML itself, so a missing key falls back to it.
    return lang === "ar" ? dict : null;
  }

  function apply(lang) {
    var html = document.documentElement;
    var table = pick(lang);
    var nodes = document.querySelectorAll("[data-i18n]");

    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      if (!el.hasAttribute("data-en")) {
        el.setAttribute("data-en", el.textContent.trim());
      }
      var value = table && table[key] ? table[key] : el.getAttribute("data-en");
      el.textContent = value;
    }

    // Attribute-level strings (placeholders, aria labels, meta).
    var attrs = document.querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrs.length; j++) {
      var a = attrs[j];
      var pairs = a.getAttribute("data-i18n-attr").split(",");
      for (var p = 0; p < pairs.length; p++) {
        var parts = pairs[p].split(":");
        var attrName = parts[0];
        var attrKey = parts[1];
        var storeKey = "data-en-" + attrName;
        if (!a.hasAttribute(storeKey)) {
          a.setAttribute(storeKey, a.getAttribute(attrName) || "");
        }
        var attrValue = table && table[attrKey] ? table[attrKey] : a.getAttribute(storeKey);
        a.setAttribute(attrName, attrValue);
      }
    }

    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    if (window.MO_META && window.MO_META[page]) {
      var meta = window.MO_META[page][lang];
      if (meta) {
        if (meta.title) {
          document.title = meta.title;
        }
        var desc = document.querySelector('meta[name="description"]');
        if (desc && meta.desc) {
          desc.setAttribute("content", meta.desc);
        }
      }
    }

    var buttons = document.querySelectorAll(".lang__btn");
    for (var k = 0; k < buttons.length; k++) {
      buttons[k].setAttribute(
        "aria-pressed",
        buttons[k].getAttribute("data-lang") === lang ? "true" : "false"
      );
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* private mode: the switch still works for this page view */
    }
  }

  function initialLang() {
    var params = new URLSearchParams(window.location.search);
    var fromUrl = params.get("lang");
    if (fromUrl === "ar" || fromUrl === "en") {
      return fromUrl;
    }
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ar" || saved === "en") {
        return saved;
      }
    } catch (e) {
      /* ignore */
    }
    return "en";
  }

  document.addEventListener("click", function (event) {
    var btn = event.target.closest ? event.target.closest(".lang__btn") : null;
    if (btn) {
      apply(btn.getAttribute("data-lang"));
    }
  });

  // Demo forms are not connected to anything. Say so instead of pretending.
  var forms = document.querySelectorAll("form[data-demo]");
  for (var f = 0; f < forms.length; f++) {
    forms[f].addEventListener("submit", function (event) {
      event.preventDefault();
      var note = this.querySelector(".form__note");
      var lang = document.documentElement.getAttribute("lang");
      var message =
        lang === "ar"
          ? "هذا نموذج تجريبي، النموذج غير موصَّل بأي بريد أو نظام حجز. للتواصل الحقيقي استخدم البريد في أسفل الصفحة."
          : "This is a concept demo. The form is not connected to any inbox or booking system. To reach me, use the email at the bottom of the page.";
      if (note) {
        note.textContent = message;
        note.hidden = false;
      }
      var button = this.querySelector('button[type="submit"]');
      if (button) {
        button.disabled = true;
      }
    });
  }

  apply(initialLang());
})();
