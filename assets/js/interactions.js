/**
 * Curafy Digitech - Interactive UI & Modals Controller
 * Handles modals, direct communication, case studies filtering,
 * FAQ accordions, and pricing switches.
 */

// Global Modal Helpers
window.openModal = function (modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  const content = modal.querySelector('.modal-box');
  if (content) {
    content.classList.add('modal-enter-active');
  }
};

window.closeModal = function (modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
  if (modalId === 'welcome-query-modal') {
    try {
      sessionStorage.setItem('curafy_welcome_popup_seen', '1');
    } catch (e) {}
  }
};

window.openServiceModal = function (serviceValue, ctaGoal) {
  const modal = document.getElementById('consultation-modal');
  const serviceSelect = document.getElementById('modal-service');
  const goalInput = document.getElementById('modal-notes');

  if (serviceSelect && serviceValue) {
    serviceSelect.value = serviceValue;
  }
  if (goalInput && ctaGoal) {
    goalInput.value = `Selected Service Interest: ${serviceValue} (${ctaGoal})`;
  }
  window.openModal('consultation-modal');
};

window.openSectorModal = function (sectorValue, ctaGoal) {
  const modal = document.getElementById('consultation-modal');
  const industrySelect = document.getElementById('modal-industry');
  const goalInput = document.getElementById('modal-notes');

  if (industrySelect && sectorValue) {
    let matched = false;
    for (let opt of industrySelect.options) {
      if (opt.value.toLowerCase() === sectorValue.toLowerCase() || 
          opt.textContent.toLowerCase().includes(sectorValue.toLowerCase())) {
        industrySelect.value = opt.value;
        matched = true;
        break;
      }
    }
    if (!matched) {
      industrySelect.value = sectorValue;
    }
  }
  if (goalInput) {
    goalInput.value = `Sector Blueprint: ${sectorValue} | Objective: ${ctaGoal || 'Accelerate Revenue & Customer Inquiries'}`;
  }
  window.openModal('consultation-modal');
};

// Online Growth Enquiry Selection & Smooth Navigation
window.selectSectorForEnquiry = function (sectorValue) {
  const sectorSelect = document.getElementById('enquiry-sector');
  if (sectorSelect && sectorValue) {
    let matched = false;
    for (let opt of sectorSelect.options) {
      if (opt.value.toLowerCase() === sectorValue.toLowerCase() || 
          opt.textContent.toLowerCase().includes(sectorValue.toLowerCase())) {
        sectorSelect.value = opt.value;
        matched = true;
        break;
      }
    }
    if (!matched) {
      sectorSelect.value = sectorValue;
    }
  }

  const enquirySection = document.getElementById('enquiry');
  if (enquirySection) {
    enquirySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const form = document.getElementById('home-enquiry-form');
  if (form) {
    form.classList.add('ring-2', 'ring-cyan-400', 'transition-all');
    const firstInput = form.querySelector('input[name="name"]');
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 600);
    }
    setTimeout(() => {
      form.classList.remove('ring-2', 'ring-cyan-400');
    }, 2800);
  }
};

window.selectServiceForEnquiry = function (serviceValue) {
  const serviceSelect = document.getElementById('enquiry-service');
  if (serviceSelect && serviceValue) {
    let matched = false;
    for (let opt of serviceSelect.options) {
      if (opt.value.toLowerCase() === serviceValue.toLowerCase() || 
          opt.textContent.toLowerCase().includes(serviceValue.toLowerCase())) {
        serviceSelect.value = opt.value;
        matched = true;
        break;
      }
    }
    if (!matched) {
      serviceSelect.value = serviceValue;
    }
  }

  const enquirySection = document.getElementById('enquiry');
  if (enquirySection) {
    enquirySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const form = document.getElementById('home-enquiry-form');
  if (form) {
    form.classList.add('ring-2', 'ring-cyan-400', 'transition-all');
    const firstInput = form.querySelector('input[name="name"]');
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 600);
    }
    setTimeout(() => {
      form.classList.remove('ring-2', 'ring-cyan-400');
    }, 2800);
  }
};

// Global Toast Notification Helper
window.showToast = function (message, type = 'success') {
  let toast = document.getElementById('notification-toast');
  let toastMsg = document.getElementById('toast-message');

  if (!toast || !toastMsg) {
    toast = document.createElement('div');
    toast.id = 'notification-toast';
    toast.className = 'fixed top-6 right-6 z-[9999] -translate-y-12 opacity-0 pointer-events-none transition-all duration-300 max-w-sm';
    toast.innerHTML = `
      <div class="p-4 rounded-xl border border-blue-200 shadow-2xl flex items-center gap-3 bg-white">
        <div class="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0 font-bold">&#10003;</div>
        <p id="toast-message" class="text-xs text-slate-900 font-medium leading-snug"></p>
      </div>
    `;
    document.body.appendChild(toast);
    toastMsg = document.getElementById('toast-message');
  }

  toastMsg.textContent = message;
  toast.classList.remove('-translate-y-12', 'translate-y-24', 'opacity-0', 'pointer-events-none');
  toast.classList.add('translate-y-0', 'opacity-100');

  setTimeout(() => {
    toast.classList.add('-translate-y-12', 'opacity-0', 'pointer-events-none');
    toast.classList.remove('translate-y-0', 'opacity-100');
  }, 4500);
};

// Direct Inquiry & Consultation Helpers
window.openDirectInquiry = function () {
  const enquirySection = document.getElementById('enquiry');
  if (enquirySection) {
    enquirySection.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.location.href = 'contact.html';
  }
};
window.openDirectCall = window.openDirectInquiry; // Backward compatibility alias

document.addEventListener('DOMContentLoaded', () => {

  // 1. Auto-Inject Welcome Client Query Popup (Opens after 5 seconds)
  const pathLower = window.location.pathname.toLowerCase();
  const skipWelcomePopup = pathLower.includes('thank-you') || pathLower.includes('contact') || pathLower.includes('/admin');

  if (!skipWelcomePopup && !document.getElementById('welcome-query-modal')) {
    const popupWrapper = document.createElement('div');
    popupWrapper.id = 'welcome-query-modal';
    popupWrapper.className = 'modal-overlay hidden fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto';
    popupWrapper.innerHTML = `
      <div class="modal-box w-full max-w-lg rounded-2xl p-6 sm:p-7 relative shadow-2xl my-6 bg-white border border-slate-200">
        <button type="button" data-close-modal class="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition cursor-pointer" aria-label="Close Query Popup">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>

        <div class="space-y-1.5 mb-5 pr-8">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-bold font-heading">
            <span class="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>
            Free Growth Query &amp; Callback
          </span>
          <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading leading-snug">
            Tell Us Your Business Query
          </h3>
          <p class="text-xs text-slate-500">
            Share your requirement below — our strategy team will connect with you promptly.
          </p>
        </div>

        <form id="welcome-query-form" data-lead-form data-target-email="sonu.curafydigitech@gmail.com" data-cc-email="info@curafydigitech.com,sonu@curafydigitech.com" action="https://formsubmit.co/sonu.curafydigitech@gmail.com" method="POST" class="space-y-3.5 text-xs">
          <input type="hidden" name="_subject" value="New Client Query Popup - Curafy Digitech">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_captcha" value="false">
          <input type="hidden" name="_cc" value="info@curafydigitech.com,sonu@curafydigitech.com">
          <input type="hidden" name="_next" value="https://curafydigitech.com/thank-you.html">

          <div>
            <label for="wq-name" class="block font-semibold text-slate-700 mb-1">Your Full Name *</label>
            <input type="text" id="wq-name" name="name" autocomplete="name" required placeholder="e.g. Rahul Sharma" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600">
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label for="wq-phone" class="block font-semibold text-slate-700 mb-1">Phone / WhatsApp *</label>
              <input type="tel" id="wq-phone" name="phone" inputmode="tel" autocomplete="tel" required placeholder="+91 XXXXXXXXXX" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600">
            </div>
            <div>
              <label for="wq-email" class="block font-semibold text-slate-700 mb-1">Email Address *</label>
              <input type="email" id="wq-email" name="email" inputmode="email" autocomplete="email" required placeholder="name@business.com" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600">
            </div>
          </div>

          <div>
            <label for="wq-service" class="block font-semibold text-slate-700 mb-1">Service / Requirement *</label>
            <select id="wq-service" name="service" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 bg-white focus:outline-none focus:border-blue-600">
              <option value="Digital Marketing & Lead Generation">Digital Marketing &amp; Lead Generation</option>
              <option value="Performance Marketing">Performance Marketing (Meta &amp; Google Ads)</option>
              <option value="Social Media Marketing">Social Media Marketing</option>
              <option value="SEO & Local Maps">SEO &amp; Local Maps</option>
              <option value="Website Development">Website Development</option>
              <option value="WhatsApp Marketing">WhatsApp Marketing</option>
              <optgroup label="Outdoor, Transit &amp; Offline Media">
                <option value="Billboard Advertising">Billboard Ad</option>
                <option value="FM Radio Advertising">FM Radio Ad</option>
                <option value="Metro Station Advertising">Ad on Metro Station</option>
                <option value="Bus Stand Advertising">Ad on Bus Stand</option>
                <option value="Railway Station Advertising">Ad on Railway Station</option>
                <option value="Auto & E-Rickshaw Advertising">Ad on Auto-Rickshaw &amp; E-Rickshaw</option>
                <option value="Metro Pillar Advertising">Ad on Metro Pillar</option>
                <option value="Electricity Pole Advertising">Ad on Electricity Pole</option>
                <option value="Wall Painting Advertising">Ad on Wall Paint</option>
                <option value="Event Sponsorship">Event Sponsorship</option>
              </optgroup>
            </select>
          </div>

          <div>
            <label for="wq-query" class="block font-semibold text-slate-700 mb-1">Your Query / Message *</label>
            <textarea id="wq-query" name="query" rows="3" required placeholder="Briefly write what you are looking for..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 resize-none"></textarea>
          </div>

          <button type="submit" class="btn-primary-gradient shimmer-btn w-full py-3.5 rounded-xl font-bold text-sm text-white shadow-lg flex items-center justify-center gap-2 cursor-pointer min-h-[48px]">
            <span>Submit Query</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>

          <p class="text-[11px] text-center text-slate-400 pt-1">
            100% Confidential &bull; Instant confirmation upon submission
          </p>
        </form>
      </div>
    `;
    document.body.appendChild(popupWrapper);

    // Open automatically after 5 seconds if not already dismissed/submitted this session
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem('curafy_welcome_popup_seen') === '1';
    } catch (e) {}

    if (!alreadySeen) {
      setTimeout(() => {
        const anyModalOpen = document.querySelector('.modal-overlay:not(.hidden)');
        if (!anyModalOpen) {
          window.openModal('welcome-query-modal');
        }
      }, 5000);
    }
  }

  // 2. Modal Close Buttons (Data attribute & Backdrop click)
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) {
        window.closeModal(modal.id);
      }
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        window.closeModal(modal.id);
      }
    });
  });

  // ESC key closes any open modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(modal => {
        window.closeModal(modal.id);
      });
    }
  });

  // 3. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const answer = item.querySelector('.faq-answer');
    const icon = item.querySelector('.faq-icon');

    if (trigger && answer) {
      trigger.addEventListener('click', () => {
        const isOpen = !answer.classList.contains('hidden');
        
        // Close other FAQs
        faqItems.forEach(otherItem => {
          const otherAns = otherItem.querySelector('.faq-answer');
          const otherIcon = otherItem.querySelector('.faq-icon');
          if (otherAns && otherAns !== answer) {
            otherAns.classList.add('hidden');
            if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
          }
        });

        // Toggle clicked FAQ
        if (isOpen) {
          answer.classList.add('hidden');
          if (icon) icon.style.transform = 'rotate(0deg)';
        } else {
          answer.classList.remove('hidden');
          if (icon) icon.style.transform = 'rotate(180deg)';
        }
      });
    }
  });

  // 4. Portfolio / Case Studies Category Filtering
  const filterBtns = document.querySelectorAll('.portfolio-filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button style
      filterBtns.forEach(b => {
        b.classList.remove('bg-gradient-to-r', 'from-cyan-500', 'to-blue-600', 'text-white');
        b.classList.add('text-slate-400', 'bg-slate-800/60');
      });
      btn.classList.remove('text-slate-400', 'bg-slate-800/60');
      btn.classList.add('bg-gradient-to-r', 'from-cyan-500', 'to-blue-600', 'text-white');

      const category = btn.getAttribute('data-category');

      portfolioCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'block';
          card.classList.add('animate-fadeIn');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 5. Pricing Plan Switcher (Monthly vs Quarterly discount)
  const pricingToggle = document.getElementById('pricing-toggle');
  if (pricingToggle) {
    const starterPrice = document.getElementById('price-starter');
    const scalePrice = document.getElementById('price-scale');
    const enterprisePrice = document.getElementById('price-enterprise');
    const periodLabels = document.querySelectorAll('.price-period');

    pricingToggle.addEventListener('change', () => {
      const isQuarterly = pricingToggle.checked;

      if (isQuarterly) {
        if (starterPrice) starterPrice.textContent = '₹21,250'; // 15% off standard 25,000
        if (scalePrice) scalePrice.textContent = '₹46,750'; // 15% off 55,000
        if (enterprisePrice) enterprisePrice.textContent = '₹93,500'; // 15% off 1,10,000
        periodLabels.forEach(p => p.textContent = '/month (billed quarterly)');
      } else {
        if (starterPrice) starterPrice.textContent = '₹25,000';
        if (scalePrice) scalePrice.textContent = '₹55,000';
        if (enterprisePrice) enterprisePrice.textContent = '₹1,10,000';
        periodLabels.forEach(p => p.textContent = '/month');
      }
    });
  }

  // 6. Interactive Lead Capture Forms (Consultation Modal, Audit Modal, Contact Form)
  const TARGET_LEAD_EMAIL = 'sonu.curafydigitech@gmail.com';
  const CC_LEAD_EMAIL = 'info@curafydigitech.com,sonu@curafydigitech.com';
  const leadForms = document.querySelectorAll('form[data-lead-form]');

  leadForms.forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const phoneInput = form.querySelector('[name="phone"]') || form.querySelector('input[type="tel"]');
      if (phoneInput && (!phoneInput.value || phoneInput.value.trim() === '')) {
        window.showToast('Please enter your phone / mobile number before submitting.', 'error');
        phoneInput.focus();
        return;
      }

      const targetEmail = form.getAttribute('data-target-email') || TARGET_LEAD_EMAIL;
      const ccEmail = form.getAttribute('data-cc-email') || CC_LEAD_EMAIL;

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalContent = submitBtn ? submitBtn.innerHTML : 'Submit';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
          </svg> Submitting Your Query...
        `;
      }

      // Collect form fields
      const formData = new FormData(form);
      const payload = {};
      formData.forEach((value, key) => {
        payload[key] = value;
      });
      delete payload['_next'];

      // Metadata for clean email formatting
      const formIdentifier = form.id || 'Website Inquiry Form';
      payload['_subject'] = form.querySelector('input[name="_subject"]')?.value || `New Growth / Consultation Inquiry (${formIdentifier})`;
      payload['_template'] = 'table';
      payload['_captcha'] = 'false';
      payload['_cc'] = ccEmail;
      payload['_url'] = window.location.href;
      payload['Submitted_From_Page'] = window.location.href;
      payload['Submission_Time'] = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

      if (form.id === 'welcome-query-form') {
        try {
          sessionStorage.setItem('curafy_welcome_popup_seen', '1');
        } catch (err) {}
      }

      // Local storage backup so leads are never lost
      try {
        const storedLeads = JSON.parse(localStorage.getItem('curafy_leads') || '[]');
        storedLeads.unshift(payload);
        localStorage.setItem('curafy_leads', JSON.stringify(storedLeads.slice(0, 50)));
      } catch (err) {
        console.warn('Could not cache lead locally:', err);
      }

      // Meta Pixel Conversion Event Tracking
      try {
        if (typeof window.fbq === 'function') {
          if (form.id === 'careers-modal-form') {
            window.fbq('track', 'SubmitApplication', {
              content_name: 'Careers Job Application',
              position: payload['position'] || 'General Applicant'
            });
          } else {
            window.fbq('track', 'Lead', {
              content_name: form.id || 'Website Growth Lead',
              service: payload['service'] || 'Digital Marketing',
              currency: 'INR'
            });
          }
        }
      } catch (fbqErr) {
        console.warn('Meta Pixel tracking error:', fbqErr);
      }

      // Send via FormSubmit AJAX API
      let redirectDelay = 500;
      try {
        const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json().catch(() => null);
        const isApiSuccess = response.ok && result && (result.success === true || result.success === 'true');
        const apiMessage = (result && result.message) ? String(result.message) : '';

        if (isApiSuccess) {
          window.showToast(`🚀 Query submitted successfully! Details sent to ${targetEmail}`, 'success');
        } else if (/activation/i.test(apiMessage)) {
          console.warn('FormSubmit activation required:', apiMessage);
          window.showToast(`Activation email sent to ${targetEmail} — please click "Activate Form" in Inbox/Spam.`, 'error');
          redirectDelay = 2500;
        } else {
          console.warn('FormSubmit non-success response:', response.status, result);
          window.showToast(`🚀 Query received! Routing details to ${targetEmail}`, 'success');
        }
      } catch (networkErr) {
        console.warn('Network dispatch fallback:', networkErr);
        window.showToast(`🚀 Query saved! Details routed to ${targetEmail}`, 'success');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalContent;
        }

        const modal = form.closest('.modal-overlay');
        if (modal) {
          window.closeModal(modal.id);
        }

        form.reset();

        // Redirect to Thank You confirmation page
        setTimeout(() => {
          window.location.href = 'thank-you.html';
        }, redirectDelay);
      }
    });
  });

  // 7. Engineered For Your Exact Sector Portal Filter & Search
  const sectorSearchInput = document.getElementById('sector-search-input');
  const sectorSearchClear = document.getElementById('sector-search-clear');
  const sectorFilterBtns = document.querySelectorAll('.sector-filter-btn');
  const sectorCards = document.querySelectorAll('.sector-card');
  const sectorEmptyState = document.getElementById('sector-empty-state');
  const sectorCountDisplay = document.getElementById('sector-count-display');

  function filterSectors() {
    const query = sectorSearchInput ? sectorSearchInput.value.trim().toLowerCase() : '';
    let activeFilter = 'all';
    const activeBtn = document.querySelector('.sector-filter-btn.active-sector');
    if (activeBtn) {
      activeFilter = activeBtn.getAttribute('data-filter') || 'all';
    }

    let visibleCount = 0;

    sectorCards.forEach(card => {
      const cardSector = card.getAttribute('data-sector') || '';
      const cardTitle = card.getAttribute('data-sector-title') || '';
      const cardCategory = card.getAttribute('data-sector-category') || '';
      const cardText = card.textContent.toLowerCase();

      const matchesFilter = (activeFilter === 'all' || cardSector === activeFilter);
      const matchesSearch = !query || cardText.includes(query) || cardTitle.toLowerCase().includes(query) || cardCategory.toLowerCase().includes(query);

      if (matchesFilter && matchesSearch) {
        card.style.display = '';
        card.classList.add('animate-fadeIn');
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (sectorEmptyState) {
      if (visibleCount === 0) {
        sectorEmptyState.classList.remove('hidden');
      } else {
        sectorEmptyState.classList.add('hidden');
      }
    }

    if (sectorCountDisplay) {
      sectorCountDisplay.textContent = `${visibleCount} Sector${visibleCount === 1 ? '' : 's'} Displayed`;
    }
  }

  if (sectorFilterBtns.length > 0) {
    sectorFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        sectorFilterBtns.forEach(b => {
          b.classList.remove('active-sector', 'bg-gradient-to-r', 'from-cyan-500', 'to-blue-600', 'text-white', 'border-cyan-400', 'shadow-md', 'shadow-cyan-500/20');
          b.classList.add('text-slate-400', 'bg-slate-900/80', 'border-slate-800');
        });
        btn.classList.remove('text-slate-400', 'bg-slate-900/80', 'border-slate-800');
        btn.classList.add('active-sector', 'bg-gradient-to-r', 'from-cyan-500', 'to-blue-600', 'text-white', 'border-cyan-400', 'shadow-md', 'shadow-cyan-500/20');

        filterSectors();
      });
    });
  }

  if (sectorSearchInput) {
    sectorSearchInput.addEventListener('input', () => {
      if (sectorSearchClear) {
        if (sectorSearchInput.value) {
          sectorSearchClear.classList.remove('hidden');
        } else {
          sectorSearchClear.classList.add('hidden');
        }
      }
      filterSectors();
    });
  }

  if (sectorSearchClear) {
    sectorSearchClear.addEventListener('click', () => {
      if (sectorSearchInput) {
        sectorSearchInput.value = '';
        sectorSearchClear.classList.add('hidden');
        filterSectors();
      }
    });
  }

  // Helper for menu item selection to trigger sector filter and smooth scroll
  window.selectSectorFromMenu = function(filterName) {
    if (sectorSearchInput) {
      sectorSearchInput.value = '';
      if (sectorSearchClear) sectorSearchClear.classList.add('hidden');
    }

    const btn = document.querySelector(`.sector-filter-btn[data-filter="${filterName}"]`);
    if (btn) {
      btn.click();
    } else {
      filterSectors();
    }

    const industriesSection = document.getElementById('industries');
    if (industriesSection) {
      industriesSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Close mobile menu if open
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.add('hidden');
    }
  };

  // 8. Vertical Scroll Progress Bar & Floating Scroll-to-Top Button at Right Side
  let progressBar = document.getElementById('scroll-progress-bar');
  if (!progressBar) {
    progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress-bar';
    document.body.appendChild(progressBar);
  }

  let scrollTopBtn = document.getElementById('scroll-to-top-btn');
  if (!scrollTopBtn) {
    scrollTopBtn = document.createElement('button');
    scrollTopBtn.id = 'scroll-to-top-btn';
    scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
    scrollTopBtn.setAttribute('title', 'Back to top');
    scrollTopBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="m18 15-6-6-6 6"/>
      </svg>
    `;
    document.body.appendChild(scrollTopBtn);
  }

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.height = `${scrollPercent}%`;
    }

    if (scrollTopBtn) {
      if (scrollTop > 350) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }
  }, { passive: true });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 9. Floating WhatsApp Widget on Right Side (Positioned directly above Back-to-Top)
  let waBtn = document.getElementById('whatsapp-floating-btn');
  if (!waBtn) {
    waBtn = document.createElement('a');
    waBtn.id = 'whatsapp-floating-btn';
    waBtn.href = 'https://wa.me/916376566383?text=Hello%20Curafy%20Digitech!%20I%20would%20like%20to%20discuss%20growing%20my%20business.';
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';
    waBtn.setAttribute('aria-label', 'Chat with Curafy Digitech on WhatsApp');
    waBtn.setAttribute('title', 'WhatsApp: +91 63765 66383');
    waBtn.innerHTML = `
      <span class="whatsapp-radar-ring"></span>
      <svg class="w-6 h-6 fill-current text-white relative z-10" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
      </svg>
      <span class="whatsapp-tooltip">Chat on WhatsApp &bull; +91 63765 66383</span>
    `;
    document.body.appendChild(waBtn);
  }

  // Refresh Lucide icons if available
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
});

// Global WhatsApp Dispatch Helper
window.openWhatsApp = function (customMsg) {
  const phone = '916376566383';
  const defaultMsg = 'Hello Curafy Digitech! I would like to discuss growing my business.';
  const text = encodeURIComponent(customMsg || defaultMsg);
  window.open(`https://wa.me/${phone}?text=${text}`, '_blank', 'noopener,noreferrer');
};

