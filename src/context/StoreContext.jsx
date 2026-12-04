import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { products as INITIAL_PRODUCTS } from "../data/product.js";
import { BLOG_ARTICLES as INITIAL_ARTICLES } from "../data/blogArticles.js";

const STORAGE_KEY = "petal_store_cms_v1";

const DEFAULT_FAQS = [
  {
    id: 1,
    questionId: "Apakah produk skincare dan makeup aman untuk kulit sensitif?",
    answerId:
      "Koleksi skincare kami dikurasi dengan bahan lembut seperti ceramide, panthenol, dan ekstrak oat. Kami tetap menyarankan patch-test jika kulitmu sangat sensitif.",
    questionEn: "Are all skincare and makeup products safe for sensitive skin?",
    answerEn:
      "Our skincare edit is curated with gentle, barrier-loving ingredients like ceramides, panthenol, and oat extract. We always recommend patch-testing new products if you have very reactive skin.",
    questionKr: "민감성 피부에도 스킨케어와 메이크업 제품이 안전한가요?",
    answerKr:
      "세라마이드, 판테놀, 오트 추출물 등 순한 성분 위주로 선별했습니다. 피부가 매우 예민한 경우 사용 전 패치 테스트를 권장합니다.",
    questionJp: "敏感肌でもスキンケアやメイク製品は使えますか？",
    answerJp:
      "セラミド、パンテノール、オーツ麦エキスなど肌にやさしい成分を中心に厳選しています。特に敏感な方は事前のパッチテストをおすすめします。",
    questionZh: "护肤和彩妆产品适合敏感肌使用吗？",
    answerZh:
      "我们的护肤系列严选神经酰胺、泛醇和燕麦精粹等温和修护成分。若您的肌肤极度敏感，建议在使用前先进行局部测试。",
  },
  {
    id: 2,
    questionId: "Apakah seluruh produk di PETAL & CO. 100% original?",
    answerId:
      "Ya, semua produk skincare dan makeup dijamin 100% asli, baru, dan berasal langsung dari mitra resmi.",
    questionEn: "Are all items at PETAL & CO. 100% authentic?",
    answerEn:
      "Yes, every skincare and makeup product is 100% authentic, freshly stocked, and sourced directly from official brand partners.",
    questionKr: "PETAL & CO.의 모든 제품은 100% 정품인가요?",
    answerKr:
      "네, 모든 스킨케어와 메이크업 제품은 공식 브랜드 파트너를 통해 직수입된 100% 정품입니다.",
    questionJp: "PETAL & CO.の商品はすべて正規品ですか？",
    answerJp:
      "はい、すべてのスキンケアおよびメイクアップ商品は公式パートナーから直接仕入れた100%正規品です。",
    questionZh: "PETAL & CO. 的所有商品都是100%正品吗？",
    answerZh:
      "是的，所有护肤与彩妆单品均由官方品牌合作伙伴直供，保证100%全新正品。",
  },
  {
    id: 3,
    questionId: "Berapa lama estimasi pengiriman?",
    answerId:
      "Pesanan dikemas dengan rapi dalam 1–2 hari kerja dan umumnya tiba dalam 2–5 hari kerja tergantung lokasi tujuan.",
    questionEn: "How long does shipping take?",
    answerEn:
      "Orders are packed with care within 1–2 business days and typically arrive within 2–5 business days depending on your location.",
    questionKr: "배송은 얼마나 걸리나요?",
    answerKr:
      "주문 후 영업일 기준 1~2일 이내 정성껏 포장되어 발송되며, 지역에 따라 2~5일 내에 도착합니다.",
    questionJp: "配送にはどのくらいかかりますか？",
    answerJp:
      "ご注文から1〜2営業日以内に丁寧に梱包・発送し、通常2〜5営業日でお届けいたします。",
    questionZh: "发货和配送需要多长时间？",
    answerZh:
      "订单将在 1–2 个工作日内用心打包发出，通常在 2–5 个工作日内送达，具体视地区而定。",
  },
  {
    id: 4,
    questionId: "Bagaimana kebijakan pengembalian & penukaran?",
    answerId:
      "Kamu dapat mengajukan pengembalian atau penukaran dalam 14 hari sejak pesanan diterima selama produk masih tersegel dan belum dibuka.",
    questionEn: "What is your return & exchange policy?",
    answerEn:
      "You may request a return or exchange within 14 days of receiving your order as long as the product is unopened, sealed, and in its original packaging.",
    questionKr: "교환 및 반품 정책은 어떻게 되나요?",
    answerKr:
      "제품을 수령하신 날로부터 14일 이내에 미개봉 및 원래 포장 상태인 경우 교환 또는 반품을 신청하실 수 있습니다.",
    questionJp: "返品・交換ポリシーについて教えてください。",
    answerJp:
      "商品到着後14日以内で、未開封・未使用かつ元のパッケージのままの状態であれば返品・交換を承ります。",
    questionZh: "退换货政策是什么？",
    answerZh:
      "在收到商品后的 14 天内，只要商品未拆封且保持原包装完好，即可申请退货或换货。",
  },
];

const DEFAULT_TESTIMONIALS = [
  {
    id: 1,
    name: "Clarissa M.",
    item: "Rosewater Barrier Hydrating Serum",
    quoteId:
      "Kulit sensitifku langsung lebih tenang dalam seminggu. Cepat meresap dan bikin wajah terasa kenyal sebelum pakai makeup.",
    quoteEn:
      "My sensitive skin calmed down within a week. It absorbs cleanly and leaves such a soft, healthy bounce under makeup.",
    quoteKr:
      "일주일 만에 민감했던 피부가 금세 진정됐어요. 흡수가 산뜻해서 메이크업 전에 바르면 피부가 정말 쫀쫀해집니다.",
    quoteJp:
      "1週間で敏感だった肌が落ち着きました。すっとなじんで、メイク前でもふっくらとした仕上がりになります。",
    quoteZh:
      "一周内敏感肌就明显舒缓了许多。吸收清爽不黏腻，妆前使用让底妆更加服帖水润。",
  },
  {
    id: 2,
    name: "Nadia K.",
    item: "Velvet Petal Soft Matte Lip Tint",
    quoteId:
      "Warnanya dusty rose yang cantik banget dan ringan di bibir—selalu jadi andalanku setiap pagi.",
    quoteEn:
      "The shade is the prettiest dusty rose and feels weightless on the lips—I reach for it every single morning.",
    quoteKr:
      "정말 예쁜 더스티 로즈 컬러에 입술이 너무 가벼워요. 매일 아침 손이 가는 데일리 아이템입니다.",
    quoteJp:
      "上品なダスティローズの色味がとても可愛く、つけ心地も軽やか。毎朝つい手に取ってしまいます。",
    quoteZh:
      "烟粉玫瑰色调太温柔了，上唇轻盈毫无负担，每天早上都离不开它。",
  },
  {
    id: 3,
    name: "Sienna R.",
    item: "Dewy Silk Cushion Foundation",
    quoteId:
      "Hasilnya seperti kulit asli yang sehat dan glowing tanpa terasa berat. Butik skincare & makeup favoritku!",
    quoteEn:
      "Looks just like fresh skin with zero cakiness. Truly my favorite skincare-meets-makeup boutique!",
    quoteKr:
      "들뜸 없이 원래 좋은 피부처럼 맑게 빛나요. 제가 가장 좋아하는 스킨케어 & 메이크업 부티크예요!",
    quoteJp:
      "厚塗り感ゼロで、素肌そのものがツヤめくような仕上がり。私のお気に入りのブティックです！",
    quoteZh:
      "妆效宛如原生好皮般透亮无粉感，真正是我最喜欢的护肤与彩妆精品店！",
  },
];

const DEFAULT_SETTINGS = {
  brandName: "PETAL & CO.",
  heroEyebrow: "",
  heroTitle: "",
  heroTagline: "",
  aboutText: "",
  promoEnabled: false,
  promoText: "Gratis ongkir untuk seluruh pesanan hari ini · Kode: PETALGLOW",
  email: "hello@petalnco.com",
  whatsapp: "6281234567890",
  sms: "+6281234567890",
  hours: "Senin – Jumat, 09:00 – 18:00 WIB",
  studio: "Jakarta Selatan, Indonesia",
  instagram: "https://instagram.com",
  tiktok: "https://tiktok.com",
  pinterest: "https://pinterest.com",
};

const DEFAULT_ORDERS = [
  {
    orderId: "ORD-2026-1044",
    date: "2026-11-30",
    customerName: "Amelia Putri",
    paymentLabel: "QRIS Instant",
    shippingLabel: "Ekspres Kilat (1-2 Hari) - Rp 240.000",
    items: [
      { id: 1, title: "Rosewater Barrier Hydrating Serum", quantity: 1, price: 28 },
      { id: 12, title: "Rose Quartz Eyeshadow Quad", quantity: 1, price: 29 },
    ],
    total: 77.7,
    status: "Diproses",
  },
  {
    orderId: "ORD-2026-1041",
    date: "2026-11-26",
    customerName: "Clarissa Mahendra",
    paymentLabel: "QRIS Instant",
    shippingLabel: "Bebas Ongkir Reguler (3-5 Hari) - Rp 0",
    items: [
      { id: 1, title: "Rosewater Barrier Hydrating Serum", quantity: 2, price: 28 },
      { id: 2, title: "Velvet Petal Soft Matte Lip Tint", quantity: 1, price: 18 },
    ],
    total: 81.4,
    status: "Selesai",
  },
  {
    orderId: "ORD-2026-1042",
    date: "2026-11-27",
    customerName: "Nadia Kusuma",
    paymentLabel: "Virtual Account",
    shippingLabel: "Ekspres Kilat (1-2 Hari) - Rp 240.000",
    items: [
      { id: 4, title: "Dewy Silk Cushion Foundation SPF 35", quantity: 1, price: 34 },
      { id: 5, title: "Peony Glow Cream Blush Stick", quantity: 1, price: 20 },
    ],
    total: 74.4,
    status: "Selesai",
  },
  {
    orderId: "ORD-2026-1043",
    date: "2026-11-12",
    customerName: "Sienna Rahma",
    paymentLabel: "Kartu Kredit/Debit",
    shippingLabel: "Bebas Ongkir Reguler (3-5 Hari) - Rp 0",
    items: [
      { id: 6, title: "Ceramide Dew Daily Gel Moisturizer", quantity: 1, price: 26 },
      { id: 9, title: "Chamomile Overnight Lip Sleeping Mask", quantity: 2, price: 16 },
    ],
    total: 63.8,
    status: "Selesai",
  },
  {
    orderId: "ORD-2026-1038",
    date: "2026-09-15",
    customerName: "bella Wijaya",
    paymentLabel: "Virtual Account",
    shippingLabel: "Bebas Ongkir Reguler (3-5 Hari) - Rp 0",
    items: [
      { id: 8, title: "Soft Focus Translucent Setting Powder", quantity: 2, price: 25 },
    ],
    total: 55.0,
    status: "Selesai",
  },
];

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const mergedProducts = Array.isArray(parsed.products)
        ? parsed.products.map((p) => {
            const def = INITIAL_PRODUCTS.find((d) => d.id === p.id);
            return def ? { ...def, ...p } : p;
          })
        : INITIAL_PRODUCTS;
      const mergedFaqs = Array.isArray(parsed.faqs)
        ? parsed.faqs.map((f) => {
            const def = DEFAULT_FAQS.find((d) => d.id === f.id);
            return def ? { ...def, ...f } : f;
          })
        : DEFAULT_FAQS;
      const mergedTestimonials = Array.isArray(parsed.testimonials)
        ? parsed.testimonials.map((item) => {
            const def = DEFAULT_TESTIMONIALS.find((d) => d.id === item.id);
            return def ? { ...def, ...item } : item;
          })
        : DEFAULT_TESTIMONIALS;
      return {
        products: mergedProducts,
        articles: Array.isArray(parsed.articles)
          ? parsed.articles
          : INITIAL_ARTICLES,
        faqs: mergedFaqs,
        testimonials: mergedTestimonials,
        orders: Array.isArray(parsed.orders) ? parsed.orders : DEFAULT_ORDERS,
        settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
      };
    }
  } catch {
    // ignore storage read error
  }

  return {
    products: INITIAL_PRODUCTS,
    articles: INITIAL_ARTICLES,
    faqs: DEFAULT_FAQS,
    testimonials: DEFAULT_TESTIMONIALS,
    orders: DEFAULT_ORDERS,
    settings: DEFAULT_SETTINGS,
  };
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage write error
    }
  }, [state]);

  const showToast = useCallback((msg = "Perubahan tersimpan!") => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(""), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Product CRUD
  function addProduct(newProduct) {
    setState((prev) => {
      const nextId =
        prev.products.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) +
        1;
      const item = {
        ...newProduct,
        id: nextId,
        price: Number(newProduct.price) || 0,
        stock: Math.max(0, Number(newProduct.stock) || 0),
        rating: Number(newProduct.rating) || 4.8,
        images: [newProduct.thumbnail],
      };
      return { ...prev, products: [item, ...prev.products] };
    });
    showToast("Produk berhasil ditambahkan!");
  }

  function updateProduct(id, updates) {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => {
        if (String(p.id) !== String(id)) return p;
        const nextThumb = updates.thumbnail ?? p.thumbnail;
        return {
          ...p,
          ...updates,
          price:
            updates.price !== undefined ? Number(updates.price) || 0 : p.price,
          stock:
            updates.stock !== undefined
              ? Math.max(0, Number(updates.stock) || 0)
              : p.stock,
          rating:
            updates.rating !== undefined
              ? Number(updates.rating) || p.rating
              : p.rating,
          images: [nextThumb],
        };
      }),
    }));
    showToast("Perubahan produk tersimpan!");
  }

  function deleteProduct(id) {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => String(p.id) !== String(id)),
    }));
    showToast("Produk dihapus.");
  }

  // Blog Article CRUD
  function addArticle(newArticle) {
    setState((prev) => {
      const nextId =
        prev.articles.reduce((max, a) => Math.max(max, Number(a.id) || 0), 0) +
        1;
      return {
        ...prev,
        articles: [{ ...newArticle, id: nextId }, ...prev.articles],
      };
    });
    showToast("Artikel berhasil ditambahkan!");
  }

  function updateArticle(id, updates) {
    setState((prev) => ({
      ...prev,
      articles: prev.articles.map((a) =>
        String(a.id) === String(id) ? { ...a, ...updates } : a
      ),
    }));
    showToast("Artikel berhasil diperbarui!");
  }

  function deleteArticle(id) {
    setState((prev) => ({
      ...prev,
      articles: prev.articles.filter((a) => String(a.id) !== String(id)),
    }));
    showToast("Artikel dihapus.");
  }

  // FAQ CRUD
  function addFaq(newFaq) {
    setState((prev) => {
      const nextId =
        prev.faqs.reduce((max, f) => Math.max(max, Number(f.id) || 0), 0) + 1;
      return { ...prev, faqs: [...prev.faqs, { ...newFaq, id: nextId }] };
    });
    showToast("FAQ berhasil ditambahkan!");
  }

  function updateFaq(id, updates) {
    setState((prev) => ({
      ...prev,
      faqs: prev.faqs.map((f) =>
        String(f.id) === String(id) ? { ...f, ...updates } : f
      ),
    }));
    showToast("FAQ berhasil diperbarui!");
  }

  function deleteFaq(id) {
    setState((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((f) => String(f.id) !== String(id)),
    }));
    showToast("FAQ dihapus.");
  }

  // Testimonials CRUD
  function addTestimonial(newItem) {
    setState((prev) => {
      const nextId =
        prev.testimonials.reduce(
          (max, item) => Math.max(max, Number(item.id) || 0),
          0
        ) + 1;
      return {
        ...prev,
        testimonials: [...prev.testimonials, { ...newItem, id: nextId }],
      };
    });
    showToast("Testimoni berhasil ditambahkan!");
  }

  function updateTestimonial(id, updates) {
    setState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((item) =>
        String(item.id) === String(id) ? { ...item, ...updates } : item
      ),
    }));
    showToast("Testimoni berhasil diperbarui!");
  }

  function deleteTestimonial(id) {
    setState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter(
        (item) => String(item.id) !== String(id)
      ),
    }));
    showToast("Testimoni dihapus.");
  }

  function recordOrder(newOrder) {
    setState((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
    }));
  }

  // Settings
  function updateSettings(updates) {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...updates },
    }));
    showToast("Pengaturan toko tersimpan!");
  }

  function resetStoreData() {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      products: INITIAL_PRODUCTS,
      articles: INITIAL_ARTICLES,
      faqs: DEFAULT_FAQS,
      testimonials: DEFAULT_TESTIMONIALS,
      orders: DEFAULT_ORDERS,
      settings: DEFAULT_SETTINGS,
    });
    showToast("Data toko dikembalikan ke default!");
  }

  return (
    <StoreContext.Provider
      value={{
        products: state.products,
        articles: state.articles,
        faqs: state.faqs,
        testimonials: state.testimonials,
        orders: state.orders,
        settings: state.settings,
        toastMessage,
        addProduct,
        updateProduct,
        deleteProduct,
        addArticle,
        updateArticle,
        deleteArticle,
        addFaq,
        updateFaq,
        deleteFaq,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        recordOrder,
        updateSettings,
        resetStoreData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return ctx;
}
