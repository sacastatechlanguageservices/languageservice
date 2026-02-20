/* ============================================
   NGO Website - Main JavaScript
   ============================================
   Handles: mobile nav, scroll animations,
   form validation, filter buttons, donation
   amount selection.
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Mobile Navigation Toggle ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  const navOverlay = document.querySelector('.nav-overlay');

  function closeNav() {
    navToggle.classList.remove('open');
    navList.classList.remove('open');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  function openNav() {
    navToggle.classList.add('open');
    navList.classList.add('open');
    navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      if (navList.classList.contains('open')) {
        closeNav();
      } else {
        openNav();
      }
    });
  }

  if (navOverlay) {
    navOverlay.addEventListener('click', closeNav);
  }

  // Close nav when a link is clicked (mobile)
  document.querySelectorAll('.nav-list a').forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  /* ---------- Scroll-Triggered Fade-In Animations ---------- */
  const fadeElements = document.querySelectorAll('.fade-in');

  function checkFadeIn() {
    fadeElements.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        el.classList.add('visible');
      }
    });
  }

  if (fadeElements.length > 0) {
    window.addEventListener('scroll', checkFadeIn);
    checkFadeIn(); // run on page load
  }

  /* ---------- Active Navigation Highlighting ---------- */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-list a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---------- Contact Form Validation ---------- */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var isValid = true;

      // Clear previous errors
      contactForm.querySelectorAll('.form-group').forEach(function (group) {
        group.classList.remove('has-error');
      });

      var name = contactForm.querySelector('#contactName');
      var email = contactForm.querySelector('#contactEmail');
      var message = contactForm.querySelector('#contactMessage');

      if (!name.value.trim()) {
        showError(name, 'Please enter your name.');
        isValid = false;
      }

      if (!email.value.trim() || !isValidEmail(email.value)) {
        showError(email, 'Please enter a valid email address.');
        isValid = false;
      }

      if (!message.value.trim()) {
        showError(message, 'Please enter your message.');
        isValid = false;
      }

      if (isValid) {
        var successMsg = contactForm.querySelector('.form-success');
        if (successMsg) {
          successMsg.classList.add('show');
        }
        contactForm.reset();
        setTimeout(function () {
          if (successMsg) successMsg.classList.remove('show');
        }, 5000);
      }
    });
  }

  /* ---------- Donation Form Validation ---------- */
  var donateForm = document.getElementById('donateForm');
  if (donateForm) {
    donateForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var isValid = true;

      donateForm.querySelectorAll('.form-group').forEach(function (group) {
        group.classList.remove('has-error');
      });

      var name = donateForm.querySelector('#donateName');
      var email = donateForm.querySelector('#donateEmail');
      var amount = donateForm.querySelector('#donateAmount');

      if (!name.value.trim()) {
        showError(name, 'Please enter your name.');
        isValid = false;
      }

      if (!email.value.trim() || !isValidEmail(email.value)) {
        showError(email, 'Please enter a valid email address.');
        isValid = false;
      }

      if (!amount.value || parseFloat(amount.value) <= 0) {
        showError(amount, 'Please enter a valid donation amount.');
        isValid = false;
      }

      if (isValid) {
        var successMsg = donateForm.querySelector('.form-success');
        if (successMsg) {
          successMsg.classList.add('show');
        }
        donateForm.reset();
        // Reset amount option selection
        document.querySelectorAll('.amount-option').forEach(function (opt) {
          opt.classList.remove('selected');
        });
        setTimeout(function () {
          if (successMsg) successMsg.classList.remove('show');
        }, 5000);
      }
    });
  }

  /* ---------- Donation Amount Quick-Select ---------- */
  var amountOptions = document.querySelectorAll('.amount-option');
  var amountInput = document.getElementById('donateAmount');

  amountOptions.forEach(function (option) {
    option.addEventListener('click', function () {
      amountOptions.forEach(function (opt) { opt.classList.remove('selected'); });
      option.classList.add('selected');
      if (amountInput) {
        amountInput.value = option.getAttribute('data-amount');
      }
    });
  });

  /* ---------- Works Page - Category Filter ---------- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var workCards = document.querySelectorAll('.work-card');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      var category = btn.getAttribute('data-filter');

      workCards.forEach(function (card) {
        if (category === 'all' || card.getAttribute('data-category') === category) {
          card.style.display = '';
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ---------- Helpers ---------- */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showError(inputEl, message) {
    var group = inputEl.closest('.form-group');
    if (group) {
      group.classList.add('has-error');
      var errorMsg = group.querySelector('.error-message');
      if (errorMsg) {
        errorMsg.textContent = message;
      }
    }
  }

});
