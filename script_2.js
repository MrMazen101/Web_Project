// ═══════════════════════════════════════════════
//  AI Solutions Hub — script.js
//  Week 5: Interactive Button
//  Week 6: Form Validation
//  Week 7: Load products from JSON (embedded)
// ═══════════════════════════════════════════════


// ── Week 5: Interactive Button ──────────────────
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
    e.preventDefault(); // بيمنع النقل الفوري
    
    // تغيير النص
    index = (index + 1) % messages.length;
    btn.textContent = messages[index];
    
    // أمر جديد: ينقلك لصفحة الخدمات بعد 600 ملي ثانية (أكتر من نص ثانية بشوية)
    setTimeout(function() {
        window.location.href = "products.html";
    }, 600); 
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


// ── Week 7: Fetch API & JSON ─────────────────────
function loadProducts() {
  var tbody = document.getElementById("products-table-body");
  if (!tbody) return;

  // استخدام Fetch API لجلب البيانات من ملف JSON
  fetch("products.json")
    .then(function(response) {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then(function(data) {
      tbody.innerHTML = ""; // مسح كلمة Loading...
      
      // بناء الجدول بناءً على الداتا اللي رجعت
      data.forEach(function (item) {
        var row = document.createElement("tr");
        row.innerHTML =
          "<td>" + item.name + "</td>" +
          "<td>" + item.price + "</td>" +
          "<td>" + item.description + "</td>";
        tbody.appendChild(row);
      });
    })
    .catch(function(error) {
      console.error("Error loading products:", error);
      tbody.innerHTML = "<tr><td colspan='3' style='text-align:center; color:#ff9999;'>Failed to load data.</td></tr>";
    });
}


// ── Init ─────────────────────────────────────────
document.addEventListener("DOMContentLoaded", function () {
  setupHeroButton();
  setupFormValidation();
  loadProducts();
});
