/* ==========================================================================
   HT PRINT — Data Store & LocalStorage Persistence Manager
   ========================================================================== */

// Versiyani oshirish — kontaktlar yoki xizmatlar o'zgarganda localStorage avtomatik yangilanadi
const HT_DATA_VERSION = "1.4";

const DEFAULT_DATA = {
  contacts: {
    phone1: "+998 98 222 20 60",
    phone1_raw: "+998982222060",
    phone2: "+998 98 222 20 80",
    phone2_raw: "+998982222080",
    telegram: "@hi_tech_print",
    telegram_url: "https://t.me/hi_tech_print",
    instagram: "@hi_tech_print",
    instagram_url: "https://instagram.com/hi_tech_print",
    address: "Toshkent viloyati Yuqorichirchiq tumani Yangibozor qorg'oni O'zbekiston MFY O'zbekiston mahallasi",
    work_hours: "Dushanba - Yakshanba: 08:00 — 22:00 (8:00 dan 22:00 gacha)",
    telegram_bot: {
      token: "8741839409:AAFX08qvjwqV2tQv_3dRRykfkXhBMdRC7uI",
      chat_id: "",
      enabled: true
    }
  },
  
  services: [
    {
      id: "tashqi-reklama",
      category: "Tashqi Reklama",
      title: "Tashqi Reklama va Konstruksiyalar",
      icon: "fa-solid fa-bullhorn",
      desc: "Kompaniyangiz uchun yuqori sifatli bino fasadi reklama konstruksiyalari, yoritgichli harflar va stendlarni tayyorlash.",
      items: ["Banner", "Stend", "Oracal", "Ploter rezka", "Tashqi reklama", "Reklama konstruksiyalari", "Hajmli harflar"]
    },
    {
      id: "poligrafiya",
      category: "Poligrafiya",
      title: "Poligrafiya va Bosma Xizmatlari",
      icon: "fa-solid fa-print",
      desc: "Premial vizitkalar, flayerlar, bukletlar hamda tezkor foto va A3/A4 bosma mahsulotlarini ishlab chiqarish.",
      items: ["Vizitka", "Buklet", "Flyer", "A3/A4 print", "Kserokopiya", "Foto 3×4", "Taklifnoma", "Boshqa poligrafiya xizmatlari"]
    },
    {
      id: "uv-print",
      category: "UV Print",
      title: "Zamonaviy Ultraviyolet (UV) Print",
      icon: "fa-solid fa-bolt",
      desc: "Qattiq va tekis materiallarga ultra-aniqlikdagi va uzoq saqlanuvchi yorqin printlarni tushirish xizmati.",
      items: ["Plastik", "PVC", "Akryl", "Kompozit", "Yog‘och", "Shisha", "Boshqa mos materiallar"]
    },
    {
      id: "dtf-print",
      category: "DTF Print",
      title: "DTF Kiyim va Tekstil Print",
      icon: "fa-solid fa-shirt",
      desc: "Futbolka, xudi, kepka hamda barcha turdagi matolarga yuvilganda o'chmaydigan Direct-to-Film bosma xizmati.",
      items: ["Futbolkaga print", "Kiyimlarga print", "Tekstilga print", "Logo", "Individual dizayn"]
    },
    {
      id: "dizayn",
      category: "Dizayn",
      title: "Professional Grafik Dizayn",
      icon: "fa-solid fa-palette",
      desc: "Reklama va poligrafiya uchun tayyor individual brending, maket va vector fayllarini noldan ishlab chiqish.",
      items: ["Banner dizayni", "Vizitka dizayni", "Flyer dizayni", "Logo", "Reklama maketi"]
    }
  ],

  portfolio: [
    {
      id: 11,
      title: "HT PRINT — DTF Bosma Jarayoni (Video)",
      category: "DTF",
      img: "assets/images/IMG_6305.MP4",
      desc: "DTF zamonaviy printerida kiyim va tekstil matolari uchun yuqori sifatli bosma jarayoni."
    },
    {
      id: 12,
      title: "HT PRINT — UV Akril Print Namunasi (Video)",
      category: "UV",
      img: "assets/images/IMG_6306.MP4",
      desc: "Qattiq shisha va akril yuzasiga yorqin UV print tushirish videolavhasi."
    },
    {
      id: 13,
      title: "HT PRINT — Tekstil va Futbolka Bosmasi (Video)",
      category: "Kiyim",
      img: "assets/images/IMG_6307.MP4",
      desc: "Futbolka va liboslarga maxsus individual dizayn bosish jarayoni."
    },
    {
      id: 14,
      title: "HT PRINT — Ishlab Chiqarish Ustaxonasi (Video)",
      category: "Boshqa",
      img: "assets/images/IMG_6308.MP4",
      desc: "HT PRINT poligrafiya va tashqi reklama markazining ish jarayoni va tayyor mahsulotlari."
    },
    {
      id: 1,
      title: "Zamonaviy Nuri 3D Hajmli Harflar",
      category: "Banner",
      img: "assets/images/outdoor_sign.jpg",
      desc: "Kompaniya uchun LED yoritgichli fasad reklama harflari."
    },
    {
      id: 2,
      title: "Premial Akril Metaldagi UV Print",
      category: "UV",
      img: "assets/images/uv_acrylic.jpg",
      desc: "Qalin shisha va akril matoga 4K aniqlikdagi UV print."
    },
    {
      id: 3,
      title: "Eksklyuziv Streetwear Xudi DTF Print",
      category: "Kiyim",
      img: "assets/images/dtf_apparel.jpg",
      desc: "100% paxta matoga yorqin va elastik DTF print."
    },
    {
      id: 4,
      title: "Matviy Qora Foil Stamped Vizitka",
      category: "Vizitka",
      img: "assets/images/business_cards.jpg",
      desc: "Qizil bo'rtma logo va soft-touch lak bilan tayyorlangan poligrafiya."
    },
    {
      id: 5,
      title: "Katta O'lchamli Premium Tashqi Banner",
      category: "Banner",
      img: "assets/images/hero_banner.jpg",
      desc: "Magazin va savdo markazlari uchun sifatli vinil banner va Oracal plyonka."
    },
    {
      id: 6,
      title: "Kiyim-kechak brendi uchun Brend-Logo Print",
      category: "DTF",
      img: "assets/images/dtf_apparel.jpg",
      desc: "Korporativ ishchi kiyimlari va futbolkalariga maxsus logotiplar."
    },
    {
      id: 7,
      title: "HT PRINT — Sublimatsiya Kruzhka (Mug) Print",
      category: "UV",
      img: "assets/images/real_mugs_print.jpg",
      desc: "Sublimatsiya texnologiyasi orqali kruzhkalarga rangli individual dizayn printlash — HT PRINT ustaxonasida."
    },
    {
      id: 8,
      title: "Jangchi Tasvirli DTF Kanvas Print",
      category: "DTF",
      img: "assets/images/real_dtf_print.jpg",
      desc: "DTF texnologiyasi yordamida katta o'lchamli kanvas matoga yuqori aniqlikdagi badiiy print."
    },
    {
      id: 9,
      title: "Sher va Yo'lbars — UV Akril Panel Print",
      category: "UV",
      img: "assets/images/real_uv_acrylic.jpg",
      desc: "Qalin akril panelga professional UV print — HT PRINT brendiga ega tayyor namuna ishi."
    },
    {
      id: 10,
      title: "HT PRINT — Yoritgichli 3D Stend Banner",
      category: "Banner",
      img: "assets/images/real_signage.jpg",
      desc: "Issiq apelsin LED yoritgichli HT PRINT brendlangan reklama stendi va devor banneri."
    }
  ],

  faqs: [
    {
      id: 1,
      question: "DTF print nima?",
      answer: "DTF (Direct-to-Film) — kiyim va tekstil matolariga yuqori aniqlikdagi printlarni maxsus plyonka orqali issiqlik yordamida ko'chirish texnologiyasi. U yuvilganda o'chmaydi, yorilmaydi va yorqinligini uzoq saqlaydi."
    },
    {
      id: 2,
      question: "UV print qaysi materiallarga qilinadi?",
      answer: "UV print plastmassa, akril (organik shisha), PVC, shisha, yog'och, kompozit va metall kabi deyarli barcha qattiq materiallar yuzasiga to'g'ridan-to'g'ri tushiriladi."
    },
    {
      id: 3,
      question: "Banner tayyorlash uchun qanday fayl kerak?",
      answer: "Banner va tashqi reklama uchun fayllar quyidagi formatlarda qabul qilinadi: CDR (CorelDraw), AI (Adobe Illustrator), PDF, TIFF, PNG yoki yuqori sifatli JPG (1:1 o'lchamda, CMYK rang rejimi)."
    },
    {
      id: 4,
      question: "Minimal buyurtma miqdori qancha?",
      answer: "HT PRINT da minimal cheklovlar yo'q! Siz 1 dona vizitkadan tortib 10,000 donagacha, yoki 1 dona futbolkadan tortib ulkan bannerlargacha buyurtma berishingiz mumkin."
    },
    {
      id: 5,
      question: "Dizayn xizmati mavjudmi?",
      answer: "Ha, albatta! Bizning professional grafik dizaynerlarimiz g'oyangiz asosida noldan reklama maketlari, logotiplar, vizitka va banner dizaynlarini tayyorlab berishadi."
    },
    {
      id: 6,
      question: "Buyurtma qancha vaqtda tayyor bo‘ladi?",
      answer: "Buyurtmalar turi va hajmiga qarab o'rtacha 1 soatdan 24 soatgacha tayyor bo'ladi. Shoshilinch buyurtmalar ustuvor tartibda tezkor bajariladi."
    }
  ],

  orders: [
    {
      id: "HT-1001",
      date: "2026-08-17 12:30",
      name: "Jasur Rahimov",
      phone: "+998 90 123 45 67",
      telegram: "@jasur_r",
      service: "DTF Kiyim Print",
      size: "A3 / XL Futbolka",
      quantity: "25 dona",
      notes: "Futbolka oldiga va orqasiga brend logotipi bosiladi.",
      fileName: "logo_vector.ai",
      status: "Ishlab chiqarishda"
    },
    {
      id: "HT-1002",
      date: "2026-08-17 14:15",
      name: "Sabina Aliyeva",
      phone: "+998 97 765 43 21",
      telegram: "@sabina_al",
      service: "Poligrafiya — Vizitka",
      size: "90x50 mm",
      quantity: "500 dona",
      notes: "Qora matviy qog'ozda oltin bo'rtma harflar.",
      fileName: "vizitka_maket.pdf",
      status: "Yangi"
    }
  ]
};

// LocalStorage Persistence Wrapper
class HTStore {

  // Versiya tekshiruvi: yangi versiya bo'lsa, contacts/services/faqs/portfolio qayta yuklanadi
  static checkVersion() {
    const savedVersion = localStorage.getItem('HT_PRINT_VERSION');
    if (savedVersion !== HT_DATA_VERSION) {
      // Faqat tez-tez o'zgaradigan kalitlarni tozalash (buyurtmalar saqlanib qoladi)
      ['contacts', 'services', 'faqs', 'portfolio'].forEach(key => {
        localStorage.removeItem(`HT_PRINT_${key}`);
      });
      localStorage.setItem('HT_PRINT_VERSION', HT_DATA_VERSION);
      console.log('HT PRINT: Ma\'lumotlar yangilandi (v' + HT_DATA_VERSION + ')');
    }
  }

  static get(key) {
    const data = localStorage.getItem(`HT_PRINT_${key}`);
    if (!data) {
      HTStore.set(key, DEFAULT_DATA[key]);
      return DEFAULT_DATA[key];
    }
    try {
      return JSON.parse(data);
    } catch(e) {
      return DEFAULT_DATA[key];
    }
  }

  static set(key, value) {
    localStorage.setItem(`HT_PRINT_${key}`, JSON.stringify(value));
  }

  static addOrder(orderData) {
    const orders = HTStore.get('orders');
    orders.unshift(orderData);
    HTStore.set('orders', orders);
    return orders;
  }

  static updateOrderStatus(orderId, newStatus) {
    const orders = HTStore.get('orders');
    const index = orders.findIndex(o => o.id === orderId);
    if (index !== -1) {
      orders[index].status = newStatus;
      HTStore.set('orders', orders);
    }
    return orders;
  }
}

// Sahifa yuklanishida versiyani tekshir
HTStore.checkVersion();
