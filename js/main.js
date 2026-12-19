// Mobile menu toggle
var menuBtn = document.getElementById("menuBtn");
var mainNav = document.getElementById("mainNav");
if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", function () {
    mainNav.classList.toggle("open");
  });
}

// Search and category filter
var filterBoxes = document.querySelectorAll(".filter-box");
for (var i = 0; i < filterBoxes.length; i++) {
  setupFilter(filterBoxes[i]);
}

function setupFilter(box) {
  var searchInput = box.querySelector(".search-input");
  var categorySelect = box.querySelector(".category-select");
  var cards = box.querySelectorAll(".card, .gallery-card");
  var emptyMsg = box.querySelector(".empty-msg");

  function runFilter() {
    var text = searchInput.value.toLowerCase();
    var category = categorySelect.value;
    var count = 0;

    for (var j = 0; j < cards.length; j++) {
      var matchesText = cards[j].textContent.toLowerCase().indexOf(text) !== -1;
      var tag = cards[j].querySelector(".tag").textContent;
      var matchesCategory = category === "" || tag === category;

      if (matchesText && matchesCategory) {
        cards[j].style.display = "";
        count++;
      } else {
        cards[j].style.display = "none";
      }
    }
    emptyMsg.style.display = count === 0 ? "block" : "none";
  }

  searchInput.addEventListener("input", runFilter);
  categorySelect.addEventListener("change", runFilter);
}

// Contact form validation
var contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("fullName").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var subject = document.getElementById("subject").value.trim();
    var message = document.getElementById("message").value.trim();
    document.getElementById("formSuccess").style.display = "none";

    var atPos = email.indexOf("@");
    var dotPos = email.lastIndexOf(".");
    var cleanPhone = phone.replace(/[\s+-]/g, "");
    var phoneDigitsOnly = true;
    for (var p = 0; p < cleanPhone.length; p++) {
      if (cleanPhone[p] < "0" || cleanPhone[p] > "9") {
        phoneDigitsOnly = false;
      }
    }

    var e1 = name === "" ? "Enter your full name." : "";
    var e2 = (atPos < 1 || dotPos < atPos + 2 || dotPos === email.length - 1 || email.indexOf(" ") !== -1) ? "Enter a valid email." : "";
    var e3 = (cleanPhone.length < 7 || cleanPhone.length > 15 || !phoneDigitsOnly) ? "Enter a valid phone number (7–15 digits)." : "";
    var e4 = subject === "" ? "Enter a subject." : "";
    var e5 = message.length < 10 ? "Write at least 10 characters." : "";

    document.getElementById("errName").textContent = e1;
    document.getElementById("errEmail").textContent = e2;
    document.getElementById("errPhone").textContent = e3;
    document.getElementById("errSubject").textContent = e4;
    document.getElementById("errMessage").textContent = e5;

    if (!e1 && !e2 && !e3 && !e4 && !e5) {
      contactForm.reset();
      document.getElementById("formSuccess").style.display = "block";
    }
  });
}
