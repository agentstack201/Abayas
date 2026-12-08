/* =========================================================
   دار العباءة - ملف JavaScript الرئيسي
   يحتوي على: بيانات المنتجات، عرض المنتجات، التصفية والبحث،
   صفحة التفاصيل، السلة، الوضع الليلي، الأسئلة الشائعة،
   والتحقق من نموذج التواصل.
   ========================================================= */

// ---------- 1. بيانات المنتجات ----------
var products = [
  {
    id: 1,
    name: "عباءة سوداء كلاسيكية",
    category: "classic",
    categoryName: "كلاسيكية",
    price: 249,
    oldPrice: 299,
    fabric: "كريب ملكي",
    image: "media/abaya-black-classic.jpg",
    description: "عباءة سوداء بقصّة مستقيمة وخامة كريب ملكي لا تتجعد، مع خطوط ساتان ناعمة على الصدر والأكمام. مناسبة للاستخدام اليومي وتمنح إطلالة أنيقة وبسيطة."
  },
  {
    id: 2,
    name: "عباءة مطرزة بالذهبي",
    category: "embroidered",
    categoryName: "مطرزة",
    price: 389,
    oldPrice: null,
    fabric: "شيفون مبطّن",
    image: "media/abaya-embroidered.jpg",
    description: "عباءة سوداء مفتوحة بتطريز ورود يدوي على الجهة الأمامية وبطانة ذهبية لامعة، مثالية للمناسبات والزيارات العائلية."
  },
  {
    id: 3,
    name: "عباءة كيمونو",
    category: "modern",
    categoryName: "عصرية",
    price: 299,
    oldPrice: 340,
    fabric: "لينن خفيف",
    image: "media/abaya-kimono.jpg",
    description: "قصّة كيمونو مفتوحة باللون الأسود مع طبقة داخلية وردية فاتحة وأكمام عريضة، خامة لينن خفيفة ومريحة في الأجواء الحارة."
  },
  {
    id: 4,
    name: "عباءة فراشة",
    category: "modern",
    categoryName: "عصرية",
    price: 279,
    oldPrice: null,
    fabric: "ندى ناعم",
    image: "media/abaya-butterfly.jpg",
    description: "عباءة سوداء بقصّة الفراشة الانسيابية وأكمام واسعة مزيّنة بتطريز فضي، بخامة ندى ناعمة الملمس وسهلة العناية."
  },
  {
    id: 5,
    name: "عباءة ملونة بيج",
    category: "colored",
    categoryName: "ملونة",
    price: 319,
    oldPrice: null,
    fabric: "كريب ياباني",
    image: "media/abaya-colored.jpg",
    description: "عباءة بلون بيج هادئ بحزام على الخصر وتطريز بارز على الجانبين وطبقات منسدلة، خيار عصري لمن تحب الألوان الترابية."
  },
  {
    id: 6,
    name: "عباءة كحلية للدوام",
    category: "classic",
    categoryName: "كلاسيكية",
    price: 229,
    oldPrice: 260,
    fabric: "كريب ياباني",
    image: "media/abaya-office.jpg",
    description: "عباءة كحلية مفتوحة بتصميم عملي وأكمام بأزرار، تُلبس فوق فستان فاتح، مناسبة للدوام والجامعة وتتحمل الاستخدام اليومي."
  }
];

// صورة بديلة تظهر إذا لم تُرفع صورة المنتج بعد
var PLACEHOLDER = "media/placeholder.svg";

// ---------- 2. دوال مساعدة ----------
function $(selector) {
  return document.querySelector(selector);
}

function findProduct(id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      return products[i];
    }
  }
  return null;
}

// استبدال أي صورة مفقودة بالصورة البديلة
function fixBrokenImages() {
  var images = document.querySelectorAll("img");
  images.forEach(function (img) {
    img.addEventListener("error", function () {
      if (img.getAttribute("src") !== PLACEHOLDER) {
        img.src = PLACEHOLDER;
      }
    });
    // إذا فشل تحميل الصورة قبل إضافة المستمع
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src") !== PLACEHOLDER) {
      img.src = PLACEHOLDER;
    }
  });
}

// ---------- 3. السلة (عدّاد فقط - لا يوجد دفع حقيقي) ----------
function getCartCount() {
  return parseInt(localStorage.getItem("cartCount") || "0", 10);
}

function updateCartBadge() {
  var badge = $("#cart-count");
  if (badge) {
    badge.textContent = getCartCount();
  }
}

function addToCart(productId, quantity) {
  var product = findProduct(productId);
  var qty = quantity || 1;
  localStorage.setItem("cartCount", getCartCount() + qty);
  updateCartBadge();
  alert("تمت إضافة \"" + product.name + "\" إلى السلة (" + qty + " قطعة) ✔");
}

function setupCartButton() {
  var cartBtn = $("#cart-btn");
  if (!cartBtn) return;
  cartBtn.addEventListener("click", function () {
    var count = getCartCount();
    if (count === 0) {
      alert("سلتك فارغة حالياً، تصفحي المنتجات وأضيفي ما يعجبك.");
    } else if (confirm("في سلتك " + count + " قطعة. هل تريدين تفريغ السلة؟")) {
      localStorage.setItem("cartCount", "0");
      updateCartBadge();
    }
  });
}

// ---------- 4. الوضع الليلي ----------
function setupDarkMode() {
  var btn = $("#theme-btn");
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
  }
  if (!btn) return;
  btn.textContent = document.body.classList.contains("dark-mode") ? "☀ فاتح" : "☾ داكن";

  btn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    var isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    btn.textContent = isDark ? "☀ فاتح" : "☾ داكن";
  });
}

// ---------- 5. قائمة الجوال ----------
function setupMobileMenu() {
  var toggle = $("#menu-toggle");
  var nav = $(".main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
}

// ---------- 6. إنشاء بطاقة منتج ----------
function createCard(p) {
  var oldPrice = p.oldPrice ? "<del>" + p.oldPrice + " ر.س</del>" : "";
  return (
    '<article class="product-card" data-category="' + p.category + '">' +
      '<a href="product.html?id=' + p.id + '">' +
        '<img src="' + p.image + '" alt="' + p.name + " - خامة " + p.fabric + '">' +
      "</a>" +
      '<div class="product-info">' +
        '<span class="tag">' + p.categoryName + "</span>" +
        "<h3>" + p.name + "</h3>" +
        '<p class="price">' + p.price + " ر.س " + oldPrice + "</p>" +
        '<div class="card-actions">' +
          '<a class="btn btn-outline" href="product.html?id=' + p.id + '">التفاصيل</a>' +
          '<button class="btn add-btn" data-id="' + p.id + '">أضيفي للسلة</button>' +
        "</div>" +
      "</div>" +
    "</article>"
  );
}

function renderProducts(container, list) {
  var html = "";
  list.forEach(function (p) {
    html += createCard(p);
  });
  container.innerHTML = html;

  container.querySelectorAll(".add-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      addToCart(parseInt(btn.dataset.id, 10), 1);
    });
  });
  fixBrokenImages();
}

// ---------- 7. الصفحة الرئيسية: المنتجات المميزة ----------
function setupFeatured() {
  var box = $("#featured-products");
  if (!box) return;
  renderProducts(box, products.slice(0, 3));
}

// ---------- 8. صفحة المنتجات: التصفية والبحث ----------
function setupProductsPage() {
  var grid = $("#products-grid");
  if (!grid) return;

  var currentCategory = "all";
  var searchInput = $("#search-input");
  var noResults = $("#no-results");

  function applyFilter() {
    var term = searchInput ? searchInput.value.trim() : "";
    var filtered = products.filter(function (p) {
      var matchCategory = currentCategory === "all" || p.category === currentCategory;
      var matchSearch = term === "" || p.name.indexOf(term) !== -1 || p.fabric.indexOf(term) !== -1;
      return matchCategory && matchSearch;
    });
    renderProducts(grid, filtered);
    noResults.style.display = filtered.length === 0 ? "block" : "none";
    $("#result-count").textContent = filtered.length;
  }

  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter-btn").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      currentCategory = btn.dataset.category;
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilter);
  }

  applyFilter();
}

// ---------- 9. صفحة تفاصيل المنتج ----------
function setupDetailsPage() {
  var details = $("#product-details");
  if (!details) return;

  // قراءة رقم المنتج من الرابط مثل product.html?id=2
  var params = new URLSearchParams(window.location.search);
  var id = parseInt(params.get("id") || "1", 10);
  var product = findProduct(id) || products[0];

  // تغيير محتوى الصفحة ديناميكياً حسب المنتج المختار
  document.title = product.name + " | دار العباءة";
  $("#d-name").textContent = product.name;
  $("#d-crumb").textContent = product.name;
  $("#d-category").textContent = product.categoryName;
  $("#d-price").innerHTML = product.price + " ر.س" + (product.oldPrice ? " <del>" + product.oldPrice + " ر.س</del>" : "");
  $("#d-desc").textContent = product.description;
  $("#d-fabric").textContent = product.fabric;
  var img = $("#d-image");
  img.src = product.image;
  img.alt = product.name + " - خامة " + product.fabric;

  // اختيار المقاس
  var selectedSize = "";
  document.querySelectorAll(".size-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".size-btn").forEach(function (b) {
        b.classList.remove("selected");
      });
      btn.classList.add("selected");
      selectedSize = btn.textContent;
      $("#d-message").textContent = "";
    });
  });

  // الكمية
  var qty = 1;
  var qtyView = $("#qty-value");
  $("#qty-plus").addEventListener("click", function () {
    if (qty < 10) qty++;
    qtyView.textContent = qty;
  });
  $("#qty-minus").addEventListener("click", function () {
    if (qty > 1) qty--;
    qtyView.textContent = qty;
  });

  // الإضافة للسلة مع التحقق من المقاس
  $("#d-add").addEventListener("click", function () {
    var msg = $("#d-message");
    if (selectedSize === "") {
      msg.style.color = "#c62828";
      msg.textContent = "فضلاً اختاري المقاس أولاً.";
      return;
    }
    msg.style.color = "#2e7d32";
    msg.textContent = "المقاس " + selectedSize + " - الإجمالي: " + product.price * qty + " ر.س";
    addToCart(product.id, qty);
  });

  // إظهار وإخفاء جدول المقاسات
  var guideBtn = $("#guide-btn");
  var guide = $("#size-guide");
  guideBtn.addEventListener("click", function () {
    guide.classList.toggle("show");
    guideBtn.textContent = guide.classList.contains("show") ? "إخفاء دليل المقاسات ▲" : "عرض دليل المقاسات ▼";
  });

  // منتجات مشابهة
  var related = products.filter(function (p) {
    return p.id !== product.id;
  }).slice(0, 3);
  renderProducts($("#related-products"), related);
}

// ---------- 10. الأسئلة الشائعة (إظهار/إخفاء) ----------
function setupFaq() {
  document.querySelectorAll(".faq-question").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.parentElement;
      item.classList.toggle("open");
      q.querySelector("span").textContent = item.classList.contains("open") ? "−" : "+";
    });
  });
}

// ---------- 11. التحقق من نموذج التواصل ----------
function setupContactForm() {
  var form = $("#contact-form");
  if (!form) return;

  function showError(fieldId, text) {
    var row = $("#" + fieldId).parentElement;
    row.classList.add("error");
    row.querySelector(".error-text").textContent = text;
  }

  function clearErrors() {
    form.querySelectorAll(".form-row").forEach(function (row) {
      row.classList.remove("error");
      var err = row.querySelector(".error-text");
      if (err) err.textContent = "";
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();
    $("#form-success").style.display = "none";

    var name = $("#name").value.trim();
    var email = $("#email").value.trim();
    var message = $("#message").value.trim();
    var valid = true;

    if (name === "") {
      showError("name", "فضلاً اكتبي الاسم.");
      valid = false;
    }
    if (email === "") {
      showError("email", "فضلاً اكتبي البريد الإلكتروني.");
      valid = false;
    } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
      showError("email", "صيغة البريد الإلكتروني غير صحيحة.");
      valid = false;
    }
    if (message === "") {
      showError("message", "فضلاً اكتبي رسالتك.");
      valid = false;
    } else if (message.length < 10) {
      showError("message", "الرسالة قصيرة جداً (10 أحرف على الأقل).");
      valid = false;
    }

    if (valid) {
      var success = $("#form-success");
      success.textContent = "شكراً " + name + "، تم استلام رسالتك وسنرد عليكِ قريباً على " + email + ".";
      success.style.display = "block";
      form.reset();
      $("#char-count").textContent = "0";
    }
  });

  // عدّاد الأحرف للرسالة (تغيير محتوى ديناميكي)
  $("#message").addEventListener("input", function () {
    $("#char-count").textContent = this.value.length;
  });
}

// ---------- 12. رسالة الترحيب حسب الوقت ----------
function setupGreeting() {
  var el = $("#greeting");
  if (!el) return;
  var hour = new Date().getHours();
  var text = "مساء الخير";
  if (hour < 12) text = "صباح الخير";
  el.textContent = text + "، أهلاً بكِ في دار العباءة";
}

// ---------- 13. تشغيل كل شيء بعد تحميل الصفحة ----------
document.addEventListener("DOMContentLoaded", function () {
  setupDarkMode();
  setupMobileMenu();
  setupCartButton();
  updateCartBadge();
  setupGreeting();
  setupFeatured();
  setupProductsPage();
  setupDetailsPage();
  setupFaq();
  setupContactForm();
  fixBrokenImages();

  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
