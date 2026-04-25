// ═══════════════════════════════════════════════
//  AI Solutions Hub — script.js
//  Week 5: Interactive Button
//  Week 6: Form Validation
//  Week 7: Load products from JSON (embedded)
// ═══════════════════════════════════════════════


// ── Week 5: Interactive Button ──────────────────
function setupHeroButton() {
  var btn = document.getElementById("hero-btn");
  if (!btn) return;

  var messages = [
    "See Our Services",
    "Let's Build Together",
    "Start Your AI Journey",
    "Explore What We Do"
  ];
  var index = 0;

  btn.addEventListener("click", function (e) {
    e.preventDefault();
    index = (index + 1) % messages.length;
    btn.textContent = messages[index];
  });
}


// ── Week 6: Form Validation ─────────────────────
function setupFormValidation() {
  var form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();

    var name    = document.getElementById("name").value.trim();
    var email   = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var valid = true;

    if (!name) {
      showError("name-error", "Name is required");
      valid = false;
    }
    if (!email) {
      showError("email-error", "Email is required");
      valid = false;
    } else if (!email.includes("@") || !email.includes(".")) {
      showError("email-error", "Please enter a valid email");
      valid = false;
    }
    if (!message) {
      showError("message-error", "Message is required");
      valid = false;
    }

    if (valid) {
      var success = document.getElementById("form-success");
      if (success) {
        success.textContent = "✓ Message sent successfully!";
        success.style.display = "block";
      }
      form.reset();
    }
  });
}

function showError(id, msg) {
  var el = document.getElementById(id);
  if (el) {
    el.textContent = msg;
    el.style.display = "block";
  }
}

function clearErrors() {
  document.querySelectorAll(".error-msg").forEach(function (el) {
    el.textContent = "";
    el.style.display = "none";
  });
  var success = document.getElementById("form-success");
  if (success) success.style.display = "none";
}


// ── Week 7: Products data (JSON format, embedded) ──
var productsData = [
  { "name": "Machine Learning",  "price": "$500", "description": "Build smart prediction models for your business" },
  { "name": "Computer Vision",   "price": "$700", "description": "Detect and recognize objects in images" },
  { "name": "Chatbot",           "price": "$300", "description": "Automated assistant to answer customer questions" },
  { "name": "Data Analysis",     "price": "$400", "description": "Analyze your data and find useful insights" },
  { "name": "NLP Solutions",     "price": "$600", "description": "Process and understand human language with AI" }
];

function loadProducts() {
  var tbody = document.getElementById("products-table-body");
  if (!tbody) return;

  tbody.innerHTML = "";
  productsData.forEach(function (item) {
    var row = document.createElement("tr");
    row.innerHTML =
      "<td>" + item.name + "</td>" +
      "<td>" + item.price + "</td>" +
      "<td>" + item.description + "</td>";
    tbody.appendChild(row);
  });
}


// ── Init ─────────────────────────────────────────
document.addEventListener("DOMContentLoaded", function () {
  setupHeroButton();
  setupFormValidation();
  loadProducts();
});
