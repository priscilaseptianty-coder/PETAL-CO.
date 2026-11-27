import { createContext, useContext, useState } from "react";

const USD_TO_IDR = 16000;

const TRANSLATIONS = {
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang Kami",
      blog: "Blog",
      products: "Produk",
      testimonial: "Testimoni",
      faq: "FAQ",
      contacts: "Kontak",
    },
    hero: {
      eyebrow: "BUTIK SKINCARE & MAKEUP",
      title: "Glow Lembut, Setiap Hari.",
      tagline:
        "Skincare lembut & makeup ringan yang diformulasikan untuk kilau alamu setiap hari.",
      cta: "JELAJAHI KOLEKSI",
      curated: "PILIHAN TERKURASI",
      quote: "Ritual lembut untuk kulit bercahaya.",
    },
    intro: {
      eyebrow: "DUNIA TERKURASI KAMI",
      title: "Skincare & Makeup Pilihan untuk Kilau Harianmu",
      description:
        "Di PETAL & CO., setiap formula di butik kami dipilih dengan teliti untuk menutrisi skin barrier dan menonjolkan fitur alamu—mulai dari serum yang menenangkan hingga lip tint lembut.",
      card1Tag: "01 / SKINCARE",
      card1Title: "Skin Barrier & Hidrasi",
      card1Text:
        "Pembersih lembut, serum penenang, dan pelembap ceramide untuk kulit sehat dan kenyal.",
      card2Tag: "02 / MAKEUP",
      card2Title: "Warna Natural Ringan",
      card2Text:
        "Cushion ringan, blush krim, dan lip tint velvet yang nyaman dipakai seharian.",
      card3Tag: "03 / SEMUA FAVORIT",
      card3Title: "Rutinitas Lengkap",
      card3Text:
        "Jelajahi seluruh koleksi kebutuhan skincare dan makeup soft-glow kami.",
    },
    catalog: {
      searchPlaceholder: "Cari skincare & makeup favoritmu…",
      collection: "Koleksi",
      showAll: "Tampilkan Semua",
      emptyProducts: "Belum ada produk tersedia.",
      emptySearch: "Tidak ada produk yang cocok dengan pencarianmu.",
    },
    product: {
      available: "Tersedia",
      low: "Menipis",
      empty: "Habis",
      inStockSuffix: "stok",
      leftSuffix: "tersisa",
      viewDetail: "Lihat Detail",
      addToCart: "+ Keranjang",
      addToCartFull: "+ Tambah ke Keranjang",
      outOfStock: "Stok Habis",
      backToCatalog: "← Kembali ke Katalog",
      notFound: "Produk tidak ditemukan.",
    },
    blog: {
      eyebrow: "JURNAL PETAL",
      title: "Cerita & Panduan Ritual",
      readArticle: "Baca Artikel →",
      backHome: "← Kembali ke Beranda",
      notFound: "Artikel tidak ditemukan.",
      by: "Oleh",
      notesTitle: "Catatan Ritual Utama",
      moreArticles: "Artikel Lainnya dari Petal Journal",
    },
    testimonials: {
      eyebrow: "KATA MEREKA",
      title: "Apa Kata Pelanggan Kami",
    },
    faq: {
      eyebrow: "TANYA JAWAB",
      title: "Pertanyaan yang Sering Diajukan",
    },
    cart: {
      emptyTitle: "Keranjang Belanja Masih Kosong",
      emptySubtitle:
        "Yuk, temukan produk skincare & makeup favoritmu di katalog kami.",
      startShopping: "Mulai Belanja",
      continueShopping: "← Lanjut Belanja",
      title: "Keranjang Belanja",
      perItem: "/ item",
      summaryTitle: "Ringkasan Pesanan",
      subtotal: "Subtotal",
      tax: "Estimasi Pajak (10%)",
      shipping: "Pengiriman",
      free: "Gratis",
      total: "Total Bayar",
      proceedCheckout: "Lanjut ke Pembayaran",
    },
    checkout: {
      emptyTitle: "Belum Ada Produk untuk Checkout",
      emptySubtitle:
        "Keranjang belanjamu masih kosong. Silakan pilih produk terlebih dahulu sebelum melanjutkan pembayaran.",
      backToCatalog: "Kembali ke Katalog",
      backToCart: "← Kembali ke Keranjang",
      title: "Checkout",
      contactSection: "Kontak & Alamat Pengiriman",
      fullName: "Nama Lengkap",
      fullNamePlaceholder: "Contoh: Clarissa Mahendra",
      email: "Email",
      address: "Alamat Lengkap",
      addressPlaceholder: "Jalan, nomor rumah, RT/RW, kecamatan",
      city: "Kota",
      postalCode: "Kode Pos",
      shippingSection: "Opsi Kurir Pengiriman",
      shippingRegular: "Bebas Ongkir Reguler (3-5 Hari)",
      shippingExpress: "Ekspres Kilat (1-2 Hari)",
      paymentSection: "Metode Pembayaran",
      paymentVA: "Virtual Account",
      paymentCard: "Kartu Kredit/Debit",
      paymentQRIS: "QRIS Instant",
      shippingCost: "Biaya Pengiriman",
      tax: "Pajak PPN (10%)",
      totalPayment: "Total Pembayaran",
      payNow: "Bayar Sekarang",
      confirmedEyebrow: "PESANAN DIKONFIRMASI",
      thankYou: "Terima Kasih",
      preparing: "Pesananmu sedang kami siapkan dengan penuh perhatian.",
      orderNumber: "Nomor Pesanan",
      shippingMethod: "Metode Pengiriman",
      paymentMethod: "Metode Pembayaran",
      totalPaid: "Total Dibayar",
      backHome: "Kembali ke Beranda",
    },
    contact: {
      backHome: "← Kembali ke Beranda",
      title: "Hubungi Kami",
      eyebrow: "HUBUNGI KAMI",
      subtitle: "Kami Senang Mendengar Darimu",
      desc: "Ada pertanyaan seputar pesanan, rekomendasi produk, atau gift wrapping? Hubungi tim kami kapan saja.",
      hours: "Jam Layanan Pelanggan",
      hoursValue: "Senin – Jumat, 09:00 – 18:00 WIB",
      studio: "Butik Studio",
      sendTitle: "Kirim Pesan",
      sentMessage:
        "Terima kasih! Pesanmu sudah kami terima. Tim PETAL & CO. akan segera membalas ke email kamu.",
      sendAnother: "Kirim Pesan Lain",
      nameLabel: "Nama Lengkap",
      namePlaceholder: "Nama kamu",
      messageLabel: "Pesan",
      messagePlaceholder: "Tulis pertanyaan atau pesanmu di sini...",
      sendBtn: "Kirim Pesan",
    },
    footer: {
      aboutHeading: "TENTANG KAMI",
      aboutText:
        "Petal & Co. adalah destinasi skincare lembut dan makeup ringan—dikurasi dengan penuh perhatian untuk memancarkan kilau alamu setiap hari.",
      careHeading: "LAYANAN PELANGGAN",
      faq: "FAQ",
      shipping: "Informasi Pengiriman",
      returns: "Pengembalian & Penukaran",
      contactHeading: "KONTAK",
      contactUs: "Hubungi Kami",
      followHeading: "IKUTI KAMI",
      copyright: "© 2026 PETAL & CO. Hak cipta dilindungi.",
    },
    floating: {
      whatsapp: "WhatsApp",
      sms: "SMS",
      email: "Email",
      faq: "FAQ",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      blog: "Blog",
      products: "Products",
      testimonial: "Testimonial",
      faq: "FAQ",
      contacts: "Contacts",
    },
    hero: {
      eyebrow: "SKINCARE & MAKEUP BOUTIQUE",
      title: "Glow Softly, Every Day.",
      tagline:
        "Gentle skincare & effortless makeup formulated for your natural glow.",
      cta: "EXPLORE COLLECTION",
      curated: "CURATED EDIT",
      quote: "Soft rituals for radiant skin.",
    },
    intro: {
      eyebrow: "OUR CURATED WORLD",
      title: "Skincare & Makeup Thoughtfully Curated for Your Daily Glow",
      description:
        "At PETAL & CO., every formula in our boutique is handpicked to nourish your skin barrier and enhance your natural features—from calming serums and daily SPF to pillowy lip tints and dewy cheek colors.",
      card1Tag: "01 / SKINCARE",
      card1Title: "Barrier & Hydration",
      card1Text:
        "Gentle cleansers, soothing serums, and ceramide moisturizers for healthy, bouncy skin.",
      card2Tag: "02 / MAKEUP",
      card2Title: "Effortless Color",
      card2Text:
        "Breathable cushion compacts, creamy blushes, and velvet lip tints made for everyday wear.",
      card3Tag: "03 / ALL FAVORITES",
      card3Title: "Complete Routine",
      card3Text:
        "Browse our full collection of skin-loving essentials and soft-glow makeup staples.",
    },
    catalog: {
      searchPlaceholder: "Search your favorite skincare & makeup…",
      collection: "Collection",
      showAll: "Show All",
      emptyProducts: "No products available yet.",
      emptySearch: "No products match your search.",
    },
    product: {
      available: "In Stock",
      low: "Low Stock",
      empty: "Out of Stock",
      inStockSuffix: "in stock",
      leftSuffix: "left",
      viewDetail: "View Details",
      addToCart: "Add to Cart",
      addToCartFull: "+ Add to Cart",
      outOfStock: "Out of Stock",
      backToCatalog: "← Back to Catalog",
      notFound: "Product not found.",
    },
    blog: {
      eyebrow: "THE PETAL JOURNAL",
      title: "Stories & Ritual Guides",
      readArticle: "Read Article →",
      backHome: "← Back to Home",
      notFound: "Article not found.",
      by: "By",
      notesTitle: "Key Ritual Notes",
      moreArticles: "More from The Petal Journal",
    },
    testimonials: {
      eyebrow: "LOVELY WORDS",
      title: "What Our Customers Say",
    },
    faq: {
      eyebrow: "Q & A",
      title: "Frequently Asked Questions",
    },
    cart: {
      emptyTitle: "Your Shopping Bag is Empty",
      emptySubtitle:
        "Discover your favorite skincare and makeup essentials in our catalog.",
      startShopping: "Start Shopping",
      continueShopping: "← Continue Shopping",
      title: "Shopping Bag",
      perItem: "/ item",
      summaryTitle: "Order Summary",
      subtotal: "Subtotal",
      tax: "Estimated Tax (10%)",
      shipping: "Shipping",
      free: "Free",
      total: "Total",
      proceedCheckout: "Proceed to Checkout",
    },
    checkout: {
      emptyTitle: "No Items Ready for Checkout",
      emptySubtitle:
        "Your shopping bag is currently empty. Please add items before proceeding to payment.",
      backToCatalog: "Back to Catalog",
      backToCart: "← Back to Cart",
      title: "Checkout",
      contactSection: "Contact & Shipping Address",
      fullName: "Full Name",
      fullNamePlaceholder: "e.g. Clarissa Mahendra",
      email: "Email",
      address: "Full Address",
      addressPlaceholder: "Street, house number, district",
      city: "City",
      postalCode: "Postal Code",
      shippingSection: "Shipping Courier",
      shippingRegular: "Free Standard Shipping (3-5 Days)",
      shippingExpress: "Express Delivery (1-2 Days)",
      paymentSection: "Payment Method",
      paymentVA: "Virtual Account",
      paymentCard: "Credit/Debit Card",
      paymentQRIS: "QRIS Instant",
      shippingCost: "Shipping Fee",
      tax: "Tax (10%)",
      totalPayment: "Total Payment",
      payNow: "Pay Now",
      confirmedEyebrow: "ORDER CONFIRMED",
      thankYou: "Thank You",
      preparing: "We are preparing your order with utmost care.",
      orderNumber: "Order Number",
      shippingMethod: "Shipping Method",
      paymentMethod: "Payment Method",
      totalPaid: "Total Paid",
      backHome: "Back to Home",
    },
    contact: {
      backHome: "← Back to Home",
      title: "Contact Us",
      eyebrow: "GET IN TOUCH",
      subtitle: "We'd Love to Hear From You",
      desc: "Have a question about an order, product recommendation, or gift wrapping? Reach out to our team anytime.",
      hours: "Customer Care Hours",
      hoursValue: "Monday – Friday, 09:00 – 18:00 WIB",
      studio: "Boutique Studio",
      sendTitle: "Send a Message",
      sentMessage:
        "Thank you! Your message has been received. Our PETAL & CO. team will reply to your email shortly.",
      sendAnother: "Send Another Message",
      nameLabel: "Full Name",
      namePlaceholder: "Your name",
      messageLabel: "Message",
      messagePlaceholder: "Write your question or message here...",
      sendBtn: "Send Message",
    },
    footer: {
      aboutHeading: "ABOUT US",
      aboutText:
        "Petal & Co. is your destination for gentle skincare and effortless makeup—thoughtfully curated to bring out your natural glow every day.",
      careHeading: "CUSTOMER CARE",
      faq: "FAQ",
      shipping: "Shipping Information",
      returns: "Returns & Exchanges",
      contactHeading: "CONTACT",
      contactUs: "Contact Us",
      followHeading: "FOLLOW US",
      copyright: "© 2026 PETAL & CO. All rights reserved.",
    },
    floating: {
      whatsapp: "WhatsApp",
      sms: "SMS",
      email: "Email",
      faq: "FAQ",
    },
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("id");

  function formatPrice(usdAmount, { decimals = false } = {}) {
    const amount = Number(usdAmount) || 0;
    if (lang === "id") {
      const idr = Math.round(amount * USD_TO_IDR);
      return `Rp ${new Intl.NumberFormat("id-ID").format(idr)}`;
    }
    if (decimals || !Number.isInteger(amount)) {
      return `$${amount.toFixed(2)}`;
    }
    return `$${amount}`;
  }

  const t = TRANSLATIONS[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, formatPrice }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
