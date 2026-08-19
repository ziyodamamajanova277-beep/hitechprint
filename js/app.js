/* ==========================================================================
   HT PRINT — Main Application JavaScript Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Application
  HTApp.init();
});

const HTApp = {
  selectedFile: null,
  activeFilter: 'Barchasi',

  init() {
    this.bindEvents();
    this.renderServices();
    this.renderPortfolio();
    this.renderFAQs();
    this.renderContacts();
    this.initAdmin();
  },

  bindEvents() {
    // Scroll Header Shadow
    window.addEventListener('scroll', () => {
      const header = document.querySelector('.header');
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });

    // Mobile Hamburger Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
      });

      // Close menu when clicking link
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          hamburger.classList.remove('active');
          navLinks.classList.remove('active');
        });
      });
    }

    // Portfolio Category Filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeFilter = btn.dataset.filter || 'Barchasi';
        this.renderPortfolio();
      });
    });

    // Order Form Drag & Drop File Upload
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('orderFile');

    if (dropZone && fileInput) {
      dropZone.addEventListener('click', () => fileInput.click());

      dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
      });

      ['dragleave', 'dragend'].forEach(type => {
        dropZone.addEventListener(type, () => dropZone.classList.remove('dragover'));
      });

      dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        if (e.dataTransfer.files.length) {
          fileInput.files = e.dataTransfer.files;
          this.handleFileSelected(e.dataTransfer.files[0]);
        }
      });

      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
          this.handleFileSelected(e.target.files[0]);
        }
      });
    }

    // Order Form Submission
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
      orderForm.addEventListener('submit', (e) => this.handleOrderSubmit(e));
    }

    // Feedback Form Submission (Taklif va Mulohazalar)
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
      feedbackForm.addEventListener('submit', (e) => this.handleFeedbackSubmit(e));
    }

    // Lightbox Close Event
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxModal = document.getElementById('lightboxModal');
    if (lightboxClose && lightboxModal) {
      const closeLightbox = () => {
        lightboxModal.classList.remove('active');
        const vid = document.getElementById('lightboxVideo');
        if (vid) { vid.pause(); vid.src = ''; }
      };
      lightboxClose.addEventListener('click', closeLightbox);
      lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) closeLightbox();
      });
    }
  },

  handleFileSelected(file) {
    const allowedExtensions = ['jpg', 'jpeg', 'png', 'pdf', 'ai', 'cdr', 'svg'];
    const ext = file.name.split('.').pop().toLowerCase();
    
    if (!allowedExtensions.includes(ext)) {
      alert('Iltimos, faqat qo\'llab-quvvatlanadigan formatdagi faylni tanlang: JPG, PNG, PDF, AI, CDR, SVG');
      return;
    }

    this.selectedFile = file;
    const previewBox = document.getElementById('filePreview');
    if (previewBox) {
      previewBox.style.display = 'flex';
      previewBox.innerHTML = `
        <span><i class="fa-solid fa-paperclip"></i> ${file.name} (${(file.size / (1024*1024)).toFixed(2)} MB)</span>
        <i class="fa-solid fa-xmark" style="cursor:pointer;" onclick="HTApp.removeSelectedFile()"></i>
      `;
    }
  },

  removeSelectedFile() {
    this.selectedFile = null;
    const fileInput = document.getElementById('orderFile');
    if (fileInput) fileInput.value = '';
    const previewBox = document.getElementById('filePreview');
    if (previewBox) previewBox.style.display = 'none';
  },

  renderServices() {
    const container = document.getElementById('servicesGrid');
    if (!container) return;

    const services = HTStore.get('services');
    container.innerHTML = services.map(srv => `
      <div class="service-card" id="service-${srv.id}">
        <div class="service-icon-box">
          <i class="${srv.icon}"></i>
        </div>
        <span class="service-category-tag">${srv.category}</span>
        <h3 class="service-title">${srv.title}</h3>
        <p class="service-desc">${srv.desc}</p>
        <ul class="subservices-list">
          ${srv.items.map(item => `<li class="subservice-chip">${item}</li>`).join('')}
        </ul>
        <div class="service-card-action">
          <button class="btn btn-primary btn-sm btn-full" onclick="HTApp.selectServiceAndOrder('${srv.title}')">
            <i class="fa-solid fa-cart-shopping"></i> BUYURTMA BERISH
          </button>
        </div>
      </div>
    `).join('');
  },

  selectServiceAndOrder(serviceTitle) {
    const serviceSelect = document.getElementById('orderServiceSelect');
    if (serviceSelect) {
      // Find matching option or set value
      for (let i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].text.includes(serviceTitle) || serviceTitle.includes(serviceSelect.options[i].text)) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    }
    // Scroll smoothly to order section
    const orderSection = document.getElementById('buyurtma');
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth' });
    }
  },

  renderPortfolio() {
    const container = document.getElementById('portfolioGrid');
    if (!container) return;

    const items = HTStore.get('portfolio');
    const filtered = this.activeFilter === 'Barchasi' 
      ? items 
      : items.filter(item => item.category.toLowerCase() === this.activeFilter.toLowerCase());

    if (filtered.length === 0) {
      container.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:3rem; color:var(--text-muted);">Ushbu kategoriyada hozircha rasmlar mavjud emas.</div>`;
      return;
    }

    container.innerHTML = filtered.map(item => {
      const isVideo = this.isVideoFile(item.img);
      const mediaEl = isVideo
        ? `<video src="${item.img}" class="portfolio-img" muted playsinline preload="metadata" style="object-fit:cover;"></video>`
        : `<img src="${item.img}" alt="${item.title}" class="portfolio-img" loading="lazy">`;
      const zoomIcon = isVideo
        ? `<i class="fa-solid fa-circle-play"></i>`
        : `<i class="fa-solid fa-magnifying-glass-plus"></i>`;

      return `
        <div class="portfolio-item" onclick="HTApp.openLightbox('${item.img}', '${item.title}', '${item.desc}', ${isVideo})">
          ${mediaEl}
          <div class="portfolio-zoom-icon">${zoomIcon}</div>
          <div class="portfolio-overlay">
            <span class="portfolio-tag">${isVideo ? '▶ ' : ''}${item.category}</span>
            <h4 class="portfolio-item-title">${item.title}</h4>
          </div>
        </div>
      `;
    }).join('');
  },

  isVideoFile(src) {
    if (!src) return false;
    return /\.(mp4|webm|mov|avi|mkv)$/i.test(src);
  },

  openLightbox(mediaUrl, title, desc, isVideo = false) {
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxImg   = document.getElementById('lightboxImg');
    const lightboxVideo = document.getElementById('lightboxVideo');

    if (!lightboxModal) return;

    if (isVideo || this.isVideoFile(mediaUrl)) {
      // Show video player
      lightboxImg.style.display = 'none';
      lightboxVideo.style.display = 'block';
      lightboxVideo.src = mediaUrl;
      lightboxVideo.load();
    } else {
      // Show image
      lightboxVideo.style.display = 'none';
      lightboxVideo.pause();
      lightboxVideo.src = '';
      lightboxImg.style.display = 'block';
      lightboxImg.src = mediaUrl;
    }

    if (lightboxTitle) {
      lightboxTitle.innerHTML = `<strong>${title}</strong><br><small style="color:var(--text-muted); font-weight:normal;">${desc}</small>`;
    }
    lightboxModal.classList.add('active');
  },

  renderFAQs() {
    const container = document.getElementById('faqContainer');
    if (!container) return;

    const faqs = HTStore.get('faqs');
    container.innerHTML = faqs.map(faq => `
      <div class="faq-item">
        <div class="faq-header" onclick="HTApp.toggleFaq(this)">
          <span>${faq.question}</span>
          <i class="fa-solid fa-chevron-down faq-toggle-icon"></i>
        </div>
        <div class="faq-body">
          <p>${faq.answer}</p>
        </div>
      </div>
    `).join('');
  },

  toggleFaq(headerEl) {
    const faqItem = headerEl.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Close other FAQs
    document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));

    if (!isActive) {
      faqItem.classList.add('active');
    }
  },

  renderContacts() {
    const contacts = HTStore.get('contacts');
    
    // Update Phone Elements
    document.querySelectorAll('.contact-phone1').forEach(el => {
      el.textContent = contacts.phone1;
      if (el.tagName === 'A') el.href = `tel:${contacts.phone1_raw}`;
    });

    document.querySelectorAll('.contact-phone2').forEach(el => {
      el.textContent = contacts.phone2;
      if (el.tagName === 'A') el.href = `tel:${contacts.phone2_raw}`;
    });

    // Update Social Handles
    document.querySelectorAll('.contact-telegram').forEach(el => {
      el.textContent = contacts.telegram;
      if (el.tagName === 'A') el.href = contacts.telegram_url;
    });

    document.querySelectorAll('.contact-instagram').forEach(el => {
      el.textContent = contacts.instagram;
      if (el.tagName === 'A') el.href = contacts.instagram_url;
    });

    // Update Address & Work hours
    const addrEl = document.getElementById('contactAddress');
    if (addrEl) addrEl.textContent = contacts.address;

    const hoursEl = document.getElementById('contactHours');
    if (hoursEl) hoursEl.textContent = contacts.work_hours;
  },

  /* ================= TELEGRAM BOT NOTIFICATION ENGINE ================= */
  async sendTelegramBotNotification(htmlMessage) {
    try {
      const contacts = HTStore.get('contacts') || {};
      const botConfig = contacts.telegram_bot || {
        token: "8741839409:AAFX08qvjwqV2tQv_3dRRykfkXhBMdRC7uI",
        chat_id: "",
        enabled: true
      };

      const token = botConfig.token || "8741839409:AAFX08qvjwqV2tQv_3dRRykfkXhBMdRC7uI";
      let chatId = botConfig.chat_id;

      // Agar chat_id bo'sh bo'lsa, getUpdates orqali avtomatik topishga harakat qilamiz
      if (!chatId) {
        try {
          const res = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
          const data = await res.json();
          if (data.ok && data.result && data.result.length > 0) {
            const lastUpdate = data.result[data.result.length - 1];
            chatId = lastUpdate.message?.chat?.id || lastUpdate.my_chat_member?.chat?.id || lastUpdate.channel_post?.chat?.id;
            if (chatId) {
              botConfig.chat_id = chatId;
              contacts.telegram_bot = botConfig;
              HTStore.set('contacts', contacts);
              console.log("HT PRINT: Telegram Chat ID avtomatik saqlandi:", chatId);
            }
          }
        } catch(e) {
          console.warn("HT PRINT: getUpdates xatosi:", e);
        }
      }

      if (!chatId) {
        console.warn("HT PRINT: Telegram Chat ID topilmadi. Iltimos, @hitechprint_bot ga /start bosing.");
        return false;
      }

      // Xabarni bot orqali yuborish
      const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: htmlMessage,
          parse_mode: 'HTML'
        })
      });

      const result = await response.json();
      if (result.ok) {
        console.log("HT PRINT: Telegram bot xabari muvaffaqiyatli yetkazildi!");
        return true;
      } else {
        console.error("HT PRINT: Telegram bot xatosi:", result.description);
        return false;
      }
    } catch(err) {
      console.error("HT PRINT: Telegram bot bilan ulanishda xato:", err);
      return false;
    }
  },

  async fetchTelegramChatId() {
    const contacts = HTStore.get('contacts') || {};
    const botConfig = contacts.telegram_bot || { token: "8741839409:AAFX08qvjwqV2tQv_3dRRykfkXhBMdRC7uI" };
    const token = document.getElementById('adminBotToken')?.value.trim() || botConfig.token || "8741839409:AAFX08qvjwqV2tQv_3dRRykfkXhBMdRC7uI";

    try {
      const res = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
      const data = await res.json();
      if (data.ok && data.result && data.result.length > 0) {
        const lastUpdate = data.result[data.result.length - 1];
        const chatId = lastUpdate.message?.chat?.id || lastUpdate.my_chat_member?.chat?.id || lastUpdate.channel_post?.chat?.id;
        const senderName = lastUpdate.message?.from?.first_name || lastUpdate.message?.from?.username || "Foydalanuvchi";
        
        if (chatId) {
          const chatIdInput = document.getElementById('adminBotChatId');
          if (chatIdInput) chatIdInput.value = chatId;
          
          botConfig.token = token;
          botConfig.chat_id = chatId;
          contacts.telegram_bot = botConfig;
          HTStore.set('contacts', contacts);

          alert(`✅ Muvaffaqiyatli! Sizning Chat ID topildi: ${chatId} (${senderName}). Saqlandi!`);
          return;
        }
      }
      alert("⚠️ Hozircha botda xabarlar topilmadi.\n\nIltimos, Telegram'da @hitechprint_bot botiga kiring va /start tugmasini bosing yoki xabar yozing, so'ngra bu tugmani qayta bosing.");
    } catch(e) {
      alert("❌ Xatolik yuz berdi. Bot tokenini tekshiring yoki internet aloqasini ko'ring: " + e.message);
    }
  },

  async sendTestTelegramMessage() {
    const contacts = HTStore.get('contacts') || {};
    const botConfig = contacts.telegram_bot || {};
    const chatId = document.getElementById('adminBotChatId')?.value.trim() || botConfig.chat_id;

    if (!chatId) {
      alert("Avval 'Chat ID ni aniqlash' tugmasini bosing yoki Chat ID ni kiriting!");
      return;
    }

    const testMsg = `🔔 <b>HT PRINT — TEST XABARI</b>\n\nTelegram Bot muvaffaqiyatli ulandi va ishlamoqda!\nSaytdan kelgan barcha buyurtmalar va takliflar shu yerga keladi.\n\n🕒 Vaqt: ${new Date().toLocaleString()}`;
    const success = await this.sendTelegramBotNotification(testMsg);
    if (success) {
      alert("✅ Test xabari Telegram'ga muvaffaqiyatli yuborildi! Telegram profilingizni tekshiring.");
    } else {
      alert("❌ Test xabari yuborilmadi. Chat ID to'g'riligini va botga /start bosilganini tekshiring.");
    }
  },

  /* ================= ORDER FORM SUBMISSION ================= */
  handleOrderSubmit(e) {
    e.preventDefault();
    const form = e.target;
    
    const orderData = {
      id: "HT-" + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      name: form.name.value.trim(),
      phone: form.phone.value.trim(),
      telegram: form.telegram.value.trim() || "@korsatilmagan",
      service: form.service.value,
      size: form.size.value.trim() || "Standart",
      quantity: form.quantity.value.trim() || "1 dona",
      notes: form.notes.value.trim() || "Izoh yo'q",
      fileName: this.selectedFile ? this.selectedFile.name : "Fayl biriktirilmagan",
      status: "Yangi"
    };

    // Save to LocalStorage Store
    HTStore.addOrder(orderData);

    // Send via Telegram Bot API
    const botOrderMsg = 
      `🛍 <b>YANGI BUYURTMA (${orderData.id})</b>\n\n` +
      `👤 <b>Mijoz:</b> ${orderData.name}\n` +
      `📞 <b>Telefon:</b> ${orderData.phone}\n` +
      `✈️ <b>Telegram:</b> ${orderData.telegram}\n` +
      `🖨 <b>Xizmat:</b> ${orderData.service}\n` +
      `📐 <b>O'lcham:</b> ${orderData.size}\n` +
      `📦 <b>Miqdor:</b> ${orderData.quantity}\n` +
      `📝 <b>Izoh:</b> ${orderData.notes}\n` +
      `📁 <b>Fayl:</b> ${orderData.fileName}\n` +
      `🕒 <b>Sana:</b> ${orderData.date}`;
    this.sendTelegramBotNotification(botOrderMsg);

    // Show Uzbek Success Confirmation Popup
    const successModal = document.getElementById('successModal');
    const modalTitle = document.getElementById('successModalTitle');
    const modalMsg = document.getElementById('successModalMsg');
    if (modalTitle) modalTitle.textContent = "Buyurtmangiz muvaffaqiyatli qabul qilindi!";
    if (modalMsg) modalMsg.textContent = "Tez orada Siz bilan mutaxassisimiz bog‘lanadi.";
    if (successModal) {
      successModal.classList.add('active');
    }

    // Set Telegram quick action button
    const tgBtn = document.getElementById('telegramOrderNotifyBtn');
    if (tgBtn) {
      const msg = encodeURIComponent(
        `📌 *YANGI BUYURTMA (${orderData.id})*\n\n` +
        `👤 *Ism:* ${orderData.name}\n` +
        `📞 *Tel:* ${orderData.phone}\n` +
        `✈️ *Telegram:* ${orderData.telegram}\n` +
        `🖨 *Xizmat:* ${orderData.service}\n` +
        `📐 *O'lcham:* ${orderData.size}\n` +
        `📦 *Miqdor:* ${orderData.quantity}\n` +
        `📝 *Izoh:* ${orderData.notes}\n` +
        `📁 *Fayl:* ${orderData.fileName}`
      );
      tgBtn.href = `https://t.me/hi_tech_print?text=${msg}`;
    }

    // Reset Form
    form.reset();
    this.removeSelectedFile();

    // Re-render Admin orders if open
    this.renderAdminOrders();
  },

  /* ================= FEEDBACK FORM SUBMISSION ================= */
  handleFeedbackSubmit(e) {
    e.preventDefault();
    const form = e.target;
    
    const feedbackData = {
      name: form.name.value.trim(),
      phone: form.phone.value.trim(),
      telegram: form.telegram.value.trim() || "@korsatilmagan",
      message: form.message.value.trim(),
      date: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    // Send via Telegram Bot API
    const botFeedbackMsg = 
      `💬 <b>YANGI TAKLIF VA MULOHAZA</b>\n\n` +
      `👤 <b>Ism:</b> ${feedbackData.name}\n` +
      `📞 <b>Telefon:</b> ${feedbackData.phone}\n` +
      `✈️ <b>Telegram:</b> ${feedbackData.telegram}\n` +
      `📝 <b>Taklif / Mulohaza:</b>\n${feedbackData.message}\n\n` +
      `🕒 <b>Vaqt:</b> ${feedbackData.date}`;
    this.sendTelegramBotNotification(botFeedbackMsg);

    // Show Success Modal
    const successModal = document.getElementById('successModal');
    const modalTitle = document.getElementById('successModalTitle');
    const modalMsg = document.getElementById('successModalMsg');
    if (modalTitle) modalTitle.textContent = "Taklif va mulohazangiz qabul qilindi!";
    if (modalMsg) modalMsg.textContent = "Fikr-mulohazangiz uchun minnatdormiz. Xabaringiz Telegram orqali mutaxassisimizga yuborildi.";
    if (successModal) {
      successModal.classList.add('active');
    }

    form.reset();
  },

  closeSuccessModal() {
    const successModal = document.getElementById('successModal');
    if (successModal) successModal.classList.remove('active');
  },

  /* ================= ADMIN PANEL ENGINE ================= */
  initAdmin() {
    const adminBtn = document.getElementById('adminTriggerBtn');
    const adminDrawer = document.getElementById('adminDrawer');
    const adminCloseBtn = document.getElementById('adminCloseBtn');

    if (adminBtn) {
      adminBtn.addEventListener('click', () => this.openAdminPrompt());
    }

    if (adminCloseBtn && adminDrawer) {
      adminCloseBtn.addEventListener('click', () => adminDrawer.classList.remove('active'));
    }

    // Admin Tab Switches
    const adminTabBtns = document.querySelectorAll('.admin-tab-btn');
    adminTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        adminTabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const targetPane = btn.dataset.tab;
        document.querySelectorAll('.admin-pane').forEach(pane => pane.classList.remove('active'));
        const activePane = document.getElementById(`admin-pane-${targetPane}`);
        if (activePane) activePane.classList.add('active');
      });
    });

    // Form handlers inside Admin
    const addPortfolioForm = document.getElementById('adminAddPortfolioForm');
    if (addPortfolioForm) {
      addPortfolioForm.addEventListener('submit', (e) => this.handleAdminAddPortfolio(e));
    }

    const addFaqForm = document.getElementById('adminAddFaqForm');
    if (addFaqForm) {
      addFaqForm.addEventListener('submit', (e) => this.handleAdminAddFaq(e));
    }

    const updateContactsForm = document.getElementById('adminContactsForm');
    if (updateContactsForm) {
      updateContactsForm.addEventListener('submit', (e) => this.handleAdminUpdateContacts(e));
    }
  },

  openAdminPrompt() {
    const password = prompt("Admin panelga kirish uchun maxfiy parolni kiriting (Default PIN: 1234):");
    if (password === "1234") {
      const adminDrawer = document.getElementById('adminDrawer');
      if (adminDrawer) {
        adminDrawer.classList.add('active');
        this.renderAdminOrders();
        this.renderAdminPortfolioList();
        this.renderAdminFaqList();
        this.populateAdminContactsForm();
      }
    } else if (password !== null) {
      alert("Noto'g'ri parol!");
    }
  },

  renderAdminOrders() {
    const tbody = document.getElementById('adminOrdersTableBody');
    if (!tbody) return;

    const orders = HTStore.get('orders');
    if (orders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:2rem; color:var(--text-muted);">Hozircha buyurtmalar kelib tushmadi.</td></tr>`;
      return;
    }

    const statusOptions = [
      "Yangi", "Bog'lanildi", "Tasdiqlandi", "Ishlab chiqarishda", "Tayyor", "Yakunlandi"
    ];

    tbody.innerHTML = orders.map(o => {
      return `
        <tr>
          <td><strong>${o.id}</strong><br><small style="color:var(--text-muted);">${o.date}</small></td>
          <td><strong>${o.name}</strong><br><small>${o.phone}</small></td>
          <td><span style="color:#0088cc;">${o.telegram}</span></td>
          <td><strong>${o.service}</strong><br><small>${o.size} (${o.quantity})</small></td>
          <td><small>${o.notes}</small><br><span style="font-size:0.75rem; color:var(--primary-red);"><i class="fa-solid fa-file"></i> ${o.fileName}</span></td>
          <td>
            <select class="form-select" style="padding:0.3rem 0.5rem; font-size:0.8rem;" onchange="HTApp.changeOrderStatus('${o.id}', this.value)">
              ${statusOptions.map(st => `<option value="${st}" ${st === o.status ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
          </td>
        </tr>
      `;
    }).join('');
  },

  changeOrderStatus(orderId, newStatus) {
    HTStore.updateOrderStatus(orderId, newStatus);
    this.renderAdminOrders();
  },

  renderAdminPortfolioList() {
    const container = document.getElementById('adminPortfolioList');
    if (!container) return;

    const items = HTStore.get('portfolio');
    container.innerHTML = items.map(item => {
      const isVideo = this.isVideoFile(item.img);
      const thumb = isVideo
        ? `<div style="width:50px;height:50px;background:rgba(230,0,35,0.15);border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;color:var(--primary-red);">▶</div>`
        : `<img src="${item.img}" style="width:50px; height:50px; object-fit:cover; border-radius:6px;">`;
      return `
        <div style="display:flex; align-items:center; justify-content:space-between; padding:0.8rem; background:rgba(255,255,255,0.03); border:1px solid var(--border-light); border-radius:8px; margin-bottom:0.5rem; gap:1rem;">
          <div style="display:flex; align-items:center; gap:1rem;">
            ${thumb}
            <div>
              <h5 style="color:#fff; font-size:0.95rem;">${item.title}</h5>
              <small style="color:var(--primary-red);">${item.category}${isVideo ? ' · 📹 Video' : ''}</small>
            </div>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="HTApp.deletePortfolioItem(${item.id})">
            <i class="fa-solid fa-trash" style="color:var(--primary-red);"></i> O'chirish
          </button>
        </div>
      `;
    }).join('');
  },

  handleAdminAddPortfolio(e) {
    e.preventDefault();
    const form = e.target;
    const items = HTStore.get('portfolio');

    const newItem = {
      id: Date.now(),
      title: form.title.value.trim(),
      category: form.category.value,
      img: form.imgUrl.value.trim() || 'assets/images/hero_banner.jpg',
      desc: form.desc.value.trim() || 'HT PRINT ish namunasi'
    };

    items.unshift(newItem);
    HTStore.set('portfolio', items);
    this.renderPortfolio();
    this.renderAdminPortfolioList();
    form.reset();
    const isVid = this.isVideoFile(newItem.img);
    alert(isVid ? "Yangi portfolio videosi muvaffaqiyatli qo'shildi!" : "Yangi portfolio rasmi muvaffaqiyatli qo'shildi!");
  },

  deletePortfolioItem(id) {
    if (!confirm("Ushbu elementni o'chirishni tasdiqlaysizmi?")) return;
    let items = HTStore.get('portfolio');
    items = items.filter(i => i.id !== id);
    HTStore.set('portfolio', items);
    this.renderPortfolio();
    this.renderAdminPortfolioList();
  },

  renderAdminFaqList() {
    const container = document.getElementById('adminFaqList');
    if (!container) return;

    const faqs = HTStore.get('faqs');
    container.innerHTML = faqs.map(faq => `
      <div style="padding:0.8rem; background:rgba(255,255,255,0.03); border:1px solid var(--border-light); border-radius:8px; margin-bottom:0.5rem; display:flex; justify-content:space-between; align-items:flex-start;">
        <div>
          <strong style="color:#fff;">${faq.question}</strong>
          <p style="color:var(--text-muted); font-size:0.85rem; margin-top:4px;">${faq.answer}</p>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="HTApp.deleteFaqItem(${faq.id})">
          <i class="fa-solid fa-trash" style="color:var(--primary-red);"></i>
        </button>
      </div>
    `).join('');
  },

  handleAdminAddFaq(e) {
    e.preventDefault();
    const form = e.target;
    const faqs = HTStore.get('faqs');

    const newFaq = {
      id: Date.now(),
      question: form.question.value.trim(),
      answer: form.answer.value.trim()
    };

    faqs.push(newFaq);
    HTStore.set('faqs', faqs);
    this.renderFAQs();
    this.renderAdminFaqList();
    form.reset();
    alert("Yangi FAQ savol-javobi qo'shildi!");
  },

  deleteFaqItem(id) {
    if (!confirm("Ushbu FAQ savolini o'chirishni tasdiqlaysizmi?")) return;
    let faqs = HTStore.get('faqs');
    faqs = faqs.filter(f => f.id !== id);
    HTStore.set('faqs', faqs);
    this.renderFAQs();
    this.renderAdminFaqList();
  },

  populateAdminContactsForm() {
    const form = document.getElementById('adminContactsForm');
    if (!form) return;
    const c = HTStore.get('contacts') || {};
    form.phone1.value = c.phone1 || "";
    form.phone2.value = c.phone2 || "";
    form.telegram.value = c.telegram || "";
    form.instagram.value = c.instagram || "";
    form.address.value = c.address || "";
    form.work_hours.value = c.work_hours || "";

    const botConfig = c.telegram_bot || {};
    if (form.botToken) form.botToken.value = botConfig.token || "8741839409:AAFX08qvjwqV2tQv_3dRRykfkXhBMdRC7uI";
    if (form.botChatId) form.botChatId.value = botConfig.chat_id || "";
  },

  handleAdminUpdateContacts(e) {
    e.preventDefault();
    const form = e.target;
    const existing = HTStore.get('contacts') || {};
    
    const contacts = {
      ...existing,
      phone1: form.phone1.value.trim(),
      phone1_raw: form.phone1.value.replace(/[^0-9+]/g, ''),
      phone2: form.phone2.value.trim(),
      phone2_raw: form.phone2.value.replace(/[^0-9+]/g, ''),
      telegram: form.telegram.value.trim(),
      telegram_url: `https://t.me/${form.telegram.value.replace('@','')}`,
      instagram: form.instagram.value.trim(),
      instagram_url: `https://instagram.com/${form.instagram.value.replace('@','')}`,
      address: form.address.value.trim(),
      work_hours: form.work_hours.value.trim(),
      telegram_bot: {
        token: form.botToken?.value.trim() || "8741839409:AAFX08qvjwqV2tQv_3dRRykfkXhBMdRC7uI",
        chat_id: form.botChatId?.value.trim() || "",
        enabled: true
      }
    };

    HTStore.set('contacts', contacts);
    this.renderContacts();
    alert("Kontaktlar va Telegram Bot sozlamalari muvaffaqiyatli saqlandi!");
  }
};
