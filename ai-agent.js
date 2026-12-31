/* Ioannis Chalellis AI assistant — Stage 3 (calendar booking)
   Set WORKER_URL after deploying worker/ (see README-STAGE1.md).
   Empty = demo mode: canned answers from public site knowledge only. No keys here, ever. */
(function () {
  "use strict";
  var WORKER_URL = "https://ioannis-chalellis-ai.johnchal711.workers.dev";
  var CONTACT_EMAIL = "johnchal711@gmail.com";

  var STR = {
    en: {
      open: "Ask Ioannis AI", close: "Close assistant", title: "Ioannis Chalellis — AI assistant",
      subtitle: "Research, teaching & AI services", placeholder: "Ask about research, teaching or services…",
      send: "Send", voice: "Voice input", speak: "Read replies aloud", enquiry: "Email enquiry",
      booking: "Book a call", langBtn: "Ελληνικά",
      greeting: "Hello. I can answer questions about Ioannis Chalellis: his DBA research in AI and inclusive education (doctorate in progress), teaching and mentoring, and AI services for organisations. How can I help?",
      note: "Demo mode until the secure backend is connected. Please do not share sensitive personal data.",
      listening: "Listening… speak now.", noVoice: "Voice input is not available in this browser. Please type instead.",
      fallback: "I can help with Ioannis's research, qualifications, teaching, AI services and prices, or contact details. For anything else, please email " + CONTACT_EMAIL + ".",
      confirmNeeded: "Please tick the confirmation box first — nothing is sent or booked without your confirmation.",
      enquiryReady: "Your enquiry is ready. Tap the email link in the chat to open it in your email app and send it yourself. Nothing has been sent yet.",
      bookingStub: "Booking is not connected yet, so nothing has been booked. Your requested time is noted in this chat; please email " + CONTACT_EMAIL + " to confirm."
    },
    el: {
      open: "Ρωτήστε το AI του Ιωάννη", close: "Κλείσιμο βοηθού", title: "Ιωάννης Χαλέλλης — AI βοηθός",
      subtitle: "Έρευνα, διδασκαλία & υπηρεσίες AI", placeholder: "Ρωτήστε για έρευνα, διδασκαλία ή υπηρεσίες…",
      send: "Αποστολή", voice: "Φωνητική εισαγωγή", speak: "Ανάγνωση απαντήσεων", enquiry: "Ερώτημα με email",
      booking: "Κλείσιμο κλήσης", langBtn: "English",
      greeting: "Γεια σας. Μπορώ να απαντήσω για τον Ιωάννη Χαλέλλη: την έρευνα DBA στην τεχνητή νοημοσύνη και τη συμπεριληπτική εκπαίδευση (διδακτορικό σε εξέλιξη), τη διδασκαλία και τις υπηρεσίες AI για οργανισμούς. Πώς μπορώ να βοηθήσω;",
      note: "Λειτουργία επίδειξης μέχρι να συνδεθεί το ασφαλές backend. Μην μοιράζεστε ευαίσθητα προσωπικά δεδομένα.",
      listening: "Ακούω… μιλήστε τώρα.", noVoice: "Η φωνητική εισαγωγή δεν είναι διαθέσιμη σε αυτόν τον browser. Γράψτε το μήνυμά σας.",
      fallback: "Μπορώ να βοηθήσω για την έρευνα, τα προσόντα, τη διδασκαλία, τις υπηρεσίες AI και τις τιμές, ή τα στοιχεία επικοινωνίας. Για οτιδήποτε άλλο, στείλτε email στο " + CONTACT_EMAIL + ".",
      confirmNeeded: "Επιβεβαιώστε πρώτα με το κουτάκι — τίποτα δεν στέλνεται ή κλείνεται χωρίς την επιβεβαίωσή σας.",
      enquiryReady: "Το ερώτημά σας είναι έτοιμο. Πατήστε τον σύνδεσμο email στη συνομιλία για να το ανοίξετε και να το στείλετε εσείς. Τίποτα δεν έχει σταλεί ακόμη.",
      bookingStub: "Το κλείσιμο ραντεβού δεν είναι ακόμη συνδεδεμένο, οπότε τίποτα δεν κλείστηκε. Στείλτε email στο " + CONTACT_EMAIL + " για επιβεβαίωση."
    }
  };

  /* Public knowledge only — mirrors the live website. No private data. */
  var KB = [
    { k: ["price", "cost", "audit", "training", "sprint", "retainer", "service", "τιμ", "κόστο", "υπηρεσ", "εκπαίδευσ"],
      en: "AI services: AI Readiness Audit £497; Staff Training Day £995; Implementation Sprint £1,995; Monthly Retainer £750/month. Email " + CONTACT_EMAIL + " to discuss.",
      el: "Υπηρεσίες AI: Έλεγχος ετοιμότητας AI £497· Ημέρα εκπαίδευσης προσωπικού £995· Implementation Sprint £1.995· Μηνιαία συνεργασία £750/μήνα. Email: " + CONTACT_EMAIL + "." },
    { k: ["dba", "doctor", "phd", "thesis", "research", "university", "διδακτορ", "έρευν", "διατριβ", "πανεπιστ"],
      en: "Ioannis is a part-time DBA researcher in AI at the University of Lancashire (UCLan), based in Liverpool. His thesis, in progress, is “The Role of Leadership in Adopting Artificial Intelligence for Inclusive Education in Higher Education: A Multi-Context Study”, supervised by Dr Zemin Chen and Dr Kingsley Omeihe. The doctorate is not yet completed.",
      el: "Ο Ιωάννης είναι ερευνητής DBA μερικής φοίτησης στην τεχνητή νοημοσύνη στο University of Lancashire (UCLan), με βάση το Λίβερπουλ. Η διατριβή του, σε εξέλιξη, αφορά τον ρόλο της ηγεσίας στην υιοθέτηση της AI για συμπεριληπτική εκπαίδευση στην ανώτατη εκπαίδευση. Το διδακτορικό δεν έχει ολοκληρωθεί ακόμη." },
    { k: ["teach", "mentor", "openclassrooms", "brilliant", "tutor", "διδασκ", "μέντορ", "καθοδ"],
      en: "He has been an OpenClassrooms mentor and project assessor since 2021, and a Brilliant Club Scholars Programme tutor, where he authored the KS4 handbook “Can AI make education fairer?”.",
      el: "Είναι μέντορας και αξιολογητής έργων στο OpenClassrooms από το 2021 και tutor στο Scholars Programme του Brilliant Club, όπου συνέγραψε το εγχειρίδιο KS4 «Can AI make education fairer?»." },
    { k: ["ariadni", "dyslexia", "greek", "interpret", "αριάδνη", "δυσλεξ", "διερμην", "ελληνικ"],
      en: "He is former president and now honorary president of Ariadni, the Athens dyslexia association, and also works as a Greek interpreter. He works in English and Greek.",
      el: "Είναι πρώην πρόεδρος και νυν επίτιμος πρόεδρος της Αριάδνης, του συλλόγου δυσλεξίας στην Αθήνα, και εργάζεται επίσης ως διερμηνέας ελληνικών. Εργάζεται στα αγγλικά και στα ελληνικά." },
    { k: ["contact", "email", "book", "call", "meet", "επικοινων", "ραντεβ", "κλήσ"],
      en: "Contact: " + CONTACT_EMAIL + " (Liverpool, UK). Use the Email enquiry or Book a call buttons below — nothing is sent or booked without your confirmation.",
      el: "Επικοινωνία: " + CONTACT_EMAIL + " (Λίβερπουλ, Ηνωμένο Βασίλειο). Χρησιμοποιήστε τα κουμπιά παρακάτω — τίποτα δεν στέλνεται ή κλείνεται χωρίς επιβεβαίωση." },
    { k: ["qualif", "degree", "cv", "experience", "προσόν", "πτυχ", "εμπειρ"],
      en: "Public profile: DBA in AI in progress (University of Lancashire), OpenClassrooms mentor/assessor since 2021, Brilliant Club tutor and handbook author, Ariadni honorary president, Greek interpreter, based in Liverpool.",
      el: "Δημόσιο προφίλ: DBA στην AI σε εξέλιξη (University of Lancashire), μέντορας/αξιολογητής OpenClassrooms από το 2021, tutor Brilliant Club, επίτιμος πρόεδρος Αριάδνης, διερμηνέας ελληνικών, βάση Λίβερπουλ." }
  ];

  function detectLang(text) {
    if (text && /[\u0370-\u03FF]/.test(text)) return "el";
    if (text && /[a-zA-Z]/.test(text)) return "en";
    return (navigator.language || "en").toLowerCase().indexOf("el") === 0 ? "el" : "en";
  }
  var lang = detectLang("");
  var speakOn = false, history = [];

  var root = document.createElement("div"); root.id = "ic-ai-root";
  root.innerHTML =
    '<button id="ic-ai-toggle" type="button" aria-expanded="false" aria-controls="ic-ai-panel"></button>' +
    '<section id="ic-ai-panel" role="dialog" aria-modal="false" aria-labelledby="ic-ai-title" hidden>' +
    ' <div class="ic-ai-head"><div><strong id="ic-ai-title"></strong><small id="ic-ai-sub"></small></div>' +
    ' <div class="ic-ai-tools"><button type="button" id="ic-ai-lang"></button>' +
    ' <button type="button" id="ic-ai-speak" aria-pressed="false">🔊</button>' +
    ' <button type="button" id="ic-ai-close" aria-label="">✕</button></div></div>' +
    ' <div id="ic-ai-log" role="log" aria-live="polite" aria-label="Chat"></div>' +
    ' <div class="ic-ai-actions"><button type="button" id="ic-ai-enquiry"></button>' +
    ' <button type="button" id="ic-ai-booking"></button></div>' +
    ' <form id="ic-ai-form"><label class="ic-ai-sr" for="ic-ai-input" style="position:absolute;left:-9999px">Message</label>' +
    ' <input id="ic-ai-input" type="text" maxlength="1000" autocomplete="off">' +
    ' <button type="button" id="ic-ai-voice" class="ic-ai-secondary" aria-label="">🎤</button>' +
    ' <button type="submit" id="ic-ai-send"></button></form>' +
    ' <p class="ic-ai-note" id="ic-ai-note"></p></section>';
  document.body.appendChild(root);

  var $ = function (id) { return document.getElementById(id); };
  var toggle = $("ic-ai-toggle"), panel = $("ic-ai-panel"), log = $("ic-ai-log"), input = $("ic-ai-input");

  function applyLang() {
    var s = STR[lang];
    toggle.textContent = "💬 " + s.open;
    $("ic-ai-title").textContent = s.title; $("ic-ai-sub").textContent = s.subtitle;
    $("ic-ai-lang").textContent = s.langBtn; $("ic-ai-close").setAttribute("aria-label", s.close);
    $("ic-ai-speak").setAttribute("aria-label", s.speak); $("ic-ai-voice").setAttribute("aria-label", s.voice);
    $("ic-ai-enquiry").textContent = s.enquiry; $("ic-ai-booking").textContent = s.booking;
    $("ic-ai-send").textContent = s.send; input.placeholder = s.placeholder;
    $("ic-ai-note").textContent = WORKER_URL ? "" : s.note;
    panel.lang = lang === "el" ? "el" : "en-GB";
  }
  function addMsg(text, who) {
    var d = document.createElement("div");
    d.className = "ic-ai-msg " + who; d.textContent = text;
    log.appendChild(d); log.scrollTop = log.scrollHeight;
    if (who === "bot" && speakOn && "speechSynthesis" in window) {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang === "el" ? "el-GR" : "en-GB";
      window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
    }
    return d;
  }
  function demoAnswer(q) {
    var low = q.toLowerCase();
    for (var i = 0; i < KB.length; i++)
      for (var j = 0; j < KB[i].k.length; j++)
        if (low.indexOf(KB[i].k[j]) !== -1) return KB[i][lang];
    return STR[lang].fallback;
  }
  function ask(q) {
    addMsg(q, "user"); history.push({ role: "user", content: q });
    if (!WORKER_URL) { var a = demoAnswer(q); addMsg(a, "bot"); history.push({ role: "assistant", content: a }); return; }
    fetch(WORKER_URL.replace(/\/$/, "") + "/chat", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: q, lang: lang, history: history.slice(-8) })
    }).then(function (r) { return r.json(); }).then(function (d) {
      var a = (d && d.reply) || STR[lang].fallback;
      addMsg(a, "bot"); history.push({ role: "assistant", content: a });
    }).catch(function () { addMsg(demoAnswer(q), "bot"); });
  }

  var greeted = false;
  toggle.addEventListener("click", function () {
    var open = panel.hidden;
    panel.hidden = !open; toggle.setAttribute("aria-expanded", String(open));
    if (open && !greeted) { greeted = true; addMsg(STR[lang].greeting, "bot"); }
    if (open) input.focus();
  });
  $("ic-ai-close").addEventListener("click", function () {
    panel.hidden = true; toggle.setAttribute("aria-expanded", "false"); toggle.focus();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panel.hidden) $("ic-ai-close").click();
  });
  $("ic-ai-lang").addEventListener("click", function () { lang = lang === "el" ? "en" : "el"; applyLang(); });
  $("ic-ai-speak").addEventListener("click", function () {
    speakOn = !speakOn; this.setAttribute("aria-pressed", String(speakOn));
    if (!speakOn && "speechSynthesis" in window) window.speechSynthesis.cancel();
  });
  $("ic-ai-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value.trim().slice(0, 1000); if (!q) return;
    lang = detectLang(q); applyLang(); input.value = ""; ask(q);
  });

  /* Voice input: Web Speech API where available, graceful fallback. */
  $("ic-ai-voice").addEventListener("click", function () {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { addMsg(STR[lang].noVoice, "bot"); return; }
    var rec = new SR();
    rec.lang = lang === "el" ? "el-GR" : "en-GB"; rec.interimResults = false;
    addMsg(STR[lang].listening, "bot");
    rec.onresult = function (ev) {
      var t = ev.results[0][0].transcript;
      lang = detectLang(t); applyLang(); ask(t);
    };
    rec.onerror = function () { addMsg(STR[lang].noVoice, "bot"); };
    rec.start();
  });

  /* Enquiry / booking: confirmation first; stubs until backend providers connected. */
  function inlineForm(kind) {
    var wrap = document.createElement("div");
    wrap.className = "ic-ai-msg bot";
    var isEnquiry = kind === "enquiry";
    wrap.innerHTML = '<form class="ic-ai-inline-form">' +
      '<label>Name <input name="name" required maxlength="100"></label>' +
      '<label>Email <input name="email" type="email" required maxlength="150"></label>' +
      (isEnquiry
        ? '<label>Message <textarea name="message" required maxlength="1500" rows="3"></textarea></label>'
        : '<label>Preferred date/time (UK) <input name="when" required maxlength="100" placeholder="e.g. Tue 13 Jan, 10:00 UK"></label>' +
          '<label>Topic <input name="topic" maxlength="200"></label>') +
      '<label><input type="checkbox" name="confirm"> ' +
      (lang === "el" ? "Επιβεβαιώνω την αποστολή/το αίτημα." : "I confirm this request.") + '</label>' +
      '<button type="submit">' + (lang === "el" ? "Επιβεβαίωση" : "Confirm") + '</button></form>';
    log.appendChild(wrap); log.scrollTop = log.scrollHeight;
    wrap.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(e.target);
      if (!f.get("confirm")) { addMsg(STR[lang].confirmNeeded, "bot"); return; }
      var payload = { name: f.get("name"), email: f.get("email"), message: f.get("message") || "",
        when: f.get("when") || "", topic: f.get("topic") || "", confirmed: true, lang: lang };
      if (WORKER_URL) {
        fetch(WORKER_URL.replace(/\/$/, "") + "/" + kind, {
          method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
        }).then(function (r) { return r.json(); }).then(function (d) {
          addMsg((d && d.message) || STR[lang].fallback, "bot");
        }).catch(function () { addMsg(STR[lang].fallback, "bot"); });
        return;
      }
      if (isEnquiry) {
        var body = encodeURIComponent(payload.message + "\n\n— " + payload.name + " (" + payload.email + ")");
        var d = addMsg(STR[lang].enquiryReady + " ", "bot");
        var a = document.createElement("a");
        a.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Website enquiry") + "&body=" + body;
        a.textContent = CONTACT_EMAIL; d.appendChild(a);
      } else {
        addMsg(STR[lang].bookingStub + " (" + payload.when + ")", "bot");
      }
    });
  }
  function bookingForm() {
      if (!WORKER_URL) { addMsg(STR[lang].bookingStub, "bot"); return; }
    var wrap = document.createElement("div");
    wrap.className = "ic-ai-msg bot";
    wrap.innerHTML = '<form class="ic-ai-inline-form">' +
      '<label>Name <input name="name" required maxlength="100"></label>' +
      '<label>Email <input name="email" type="email" required maxlength="150"></label>' +
      '<label>Topic <input name="topic" maxlength="200"></label>' +
      '<div class="ic-ai-slots" role="group" aria-label="Proposed times (UK)">' +
      (lang === "el" ? "Φόρτωση διαθέσιμων ωρών…" : "Loading proposed times (UK)…") + '</div>' +
      '<label><input type="checkbox" name="confirm"> ' +
      (lang === "el" ? "Επιβεβαιώνω το ραντεβού." : "I confirm this booking.") + '</label>' +
      '<button type="submit">' + (lang === "el" ? "Κλείσιμο ραντεβού" : "Book selected time") + '</button></form>';
    log.appendChild(wrap); log.scrollTop = log.scrollHeight;
    var slotsBox = wrap.querySelector(".ic-ai-slots"), selected = null;
    fetch(WORKER_URL.replace(/\/$/, "") + "/availability", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: "{}"
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || (d.status && d.status !== "ok") || !d.slots || !d.slots.length) {
        slotsBox.textContent = (d && d.message) || STR[lang].bookingStub; return;
      }
      slotsBox.innerHTML = "";
      d.slots.slice(0, 12).forEach(function (s) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "ic-ai-slot"; b.setAttribute("aria-pressed", "false");
        b.textContent = new Intl.DateTimeFormat(lang === "el" ? "el-GR" : "en-GB",
          { timeZone: "Europe/London", weekday: "short", day: "numeric", month: "short",
            hour: "2-digit", minute: "2-digit" }).format(new Date(s.start)) + " UK";
        b.addEventListener("click", function () {
          selected = s.start;
          slotsBox.querySelectorAll(".ic-ai-slot").forEach(function (x) {
            x.setAttribute("aria-pressed", String(x === b)); });
        });
        slotsBox.appendChild(b);
      });
    }).catch(function () { slotsBox.textContent = STR[lang].bookingStub; });
    wrap.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(e.target);
      if (!selected) { addMsg(lang === "el" ? "Επιλέξτε πρώτα ώρα." : "Please choose a proposed time first.", "bot"); return; }
      if (!f.get("confirm")) { addMsg(STR[lang].confirmNeeded, "bot"); return; }
      fetch(WORKER_URL.replace(/\/$/, "") + "/booking", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: f.get("name"), email: f.get("email"),
          topic: f.get("topic") || "", start: selected, confirmed: true, lang: lang })
      }).then(function (r) { return r.json(); }).then(function (d) {
        addMsg(((d && d.message) || STR[lang].fallback) + (d && d.meetLink ? " " + d.meetLink : ""), "bot");
      }).catch(function () { addMsg(STR[lang].fallback, "bot"); });
    });
  }
  $("ic-ai-enquiry").addEventListener("click", function () { inlineForm("enquiry"); });
  $("ic-ai-booking").addEventListener("click", function () { bookingForm(); });

  applyLang();
})();
