// =========================================================
// متجر عِطر - ملف JavaScript
// كل جزء يتأكد أولاً أن عناصره موجودة في الصفحة الحالية،
// لأن نفس الملف مربوط بالصفحات الأربع.
// =========================================================


// ---------- 1) قائمة الموبايل (موجودة في كل الصفحات) ----------
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
        // toggle: يضيف الكلاس إذا لم يكن موجوداً ويحذفه إذا كان موجوداً
        mainNav.classList.toggle("open");

        // تغيير شكل الزر بين ☰ و ✕
        if (mainNav.classList.contains("open")) {
            menuToggle.textContent = "✕";
        } else {
            menuToggle.textContent = "☰";
        }
    });
}


// ---------- 2) فلترة العطور (صفحة المجموعة) ----------
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        // نقرأ نوع الفلتر من data-filter الموجود على الزر
        const filter = button.dataset.filter;

        // نزيل active من كل الأزرار ونضيفه للزر المضغوط فقط
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");

        // نعرض البطاقات المطابقة ونخفي الباقي
        productCards.forEach(function (card) {
            if (filter === "all" || card.dataset.category === filter) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});


// ---------- 3) اختيار الحجم والكمية (صفحة تفاصيل المنتج) ----------
const sizeButtons = document.querySelectorAll(".size-btn");
const priceText = document.querySelector("#product-price");
const qtyText = document.querySelector("#qty");
const plusBtn = document.querySelector("#plus");
const minusBtn = document.querySelector("#minus");
const addToCartBtn = document.querySelector("#add-to-cart");
const cartMessage = document.querySelector("#cart-message");

let quantity = 1;
let unitPrice = 120; // سعر الحجم الافتراضي (50 مل)

// دالة تحسب السعر الكلي = سعر الحجم × الكمية وتعرضه
function updatePrice() {
    if (priceText) {
        priceText.textContent = unitPrice * quantity + " $";
    }
}

sizeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        sizeButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");

        // السعر محفوظ في data-price على كل زر، و Number تحوله من نص إلى رقم
        unitPrice = Number(button.dataset.price);
        updatePrice();
    });
});

if (plusBtn && minusBtn && qtyText) {
    plusBtn.addEventListener("click", function () {
        quantity++;
        qtyText.textContent = quantity;
        updatePrice();
    });

    minusBtn.addEventListener("click", function () {
        // لا نسمح أن تصبح الكمية أقل من 1
        if (quantity > 1) {
            quantity--;
            qtyText.textContent = quantity;
            updatePrice();
        }
    });
}

if (addToCartBtn && cartMessage) {
    addToCartBtn.addEventListener("click", function () {
        const activeSize = document.querySelector(".size-btn.active").textContent;
        cartMessage.textContent = "تمت إضافة " + quantity + " × (" + activeSize + ") إلى السلة ✓";
    });
}


// ---------- 4) التحقق من نموذج التواصل (صفحة التواصل) ----------
const contactForm = document.querySelector("#contact-form");

// دالة تعرض رسالة خطأ تحت الحقل
function showError(input, message) {
    const group = input.parentElement;          // div.form-group
    group.classList.add("invalid");
    group.querySelector(".error-message").textContent = message;
}

// دالة تزيل رسالة الخطأ
function clearError(input) {
    const group = input.parentElement;
    group.classList.remove("invalid");
    group.querySelector(".error-message").textContent = "";
}

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        // نمنع إرسال النموذج وإعادة تحميل الصفحة
        event.preventDefault();

        const nameInput = document.querySelector("#name");
        const emailInput = document.querySelector("#email");
        const messageInput = document.querySelector("#message");
        const successText = document.querySelector("#form-success");

        let isValid = true;

        // trim() تحذف المسافات من البداية والنهاية
        if (nameInput.value.trim().length < 3) {
            showError(nameInput, "الاسم يجب أن يكون 3 أحرف على الأقل");
            isValid = false;
        } else {
            clearError(nameInput);
        }

        // نتحقق أن البريد يحتوي على @ و .
        const email = emailInput.value.trim();
        if (!email.includes("@") || !email.includes(".")) {
            showError(emailInput, "الرجاء إدخال بريد إلكتروني صحيح");
            isValid = false;
        } else {
            clearError(emailInput);
        }

        if (messageInput.value.trim().length < 10) {
            showError(messageInput, "الرسالة يجب أن تكون 10 أحرف على الأقل");
            isValid = false;
        } else {
            clearError(messageInput);
        }

        // إذا كانت كل الحقول صحيحة
        if (isValid) {
            successText.textContent = "شكراً " + nameInput.value.trim() + "، تم استلام رسالتك وسنتواصل معك قريباً 🌹";
            contactForm.reset(); // تفريغ الحقول
        } else {
            successText.textContent = "";
        }
    });
}
