/* =========================================================
   MediBook - ملف JavaScript الرئيسي
   1) قائمة الهاتف
   2) فلترة الأطباء حسب التخصص (صفحة الأطباء)
   3) نموذج الحجز: اختيار الطبيب من الرابط، منع التواريخ الماضية،
      وإظهار تذكرة التأكيد (صفحة الحجز)
   ========================================================= */

/* ---------- 1) قائمة الهاتف ---------- */
const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuButton && mainNav) {
    menuButton.addEventListener("click", function () {
        // toggle تضيف الكلاس إن لم يكن موجوداً وتحذفه إن كان موجوداً
        const isOpen = mainNav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute("aria-label", isOpen ? "إغلاق القائمة" : "فتح القائمة");
    });
}

/* ---------- 2) فلترة الأطباء ---------- */
const filterButtons = document.querySelectorAll(".filter-btn");
const doctorCards = document.querySelectorAll(".doctors-grid .doctor-card");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selected = button.dataset.filter; // قيمة data-filter

        // تمييز الزر المضغوط فقط
        filterButtons.forEach(function (b) {
            b.classList.remove("active");
        });
        button.classList.add("active");

        // إظهار البطاقات المطابقة وإخفاء الباقي
        doctorCards.forEach(function (card) {
            const match = selected === "all" || card.dataset.specialty === selected;
            card.classList.toggle("is-hidden", !match);
        });
    });
});

/* ---------- 3) نموذج الحجز ---------- */
const form = document.querySelector("#appointment-form");

if (form) {
    const doctorSelect = document.querySelector("#doctor");
    const serviceSelect = document.querySelector("#service");
    const dateInput = document.querySelector("#date");
    const formCard = document.querySelector("#form-card");
    const confirmBox = document.querySelector("#confirm");

    // أ) منع اختيار يوم مضى: أقل تاريخ مسموح هو اليوم
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateInput.min = yyyy + "-" + mm + "-" + dd;

    // ب) عند اختيار طبيب تُختار خدمته تلقائياً
    function syncServiceWithDoctor() {
        const option = doctorSelect.selectedOptions[0];
        if (option && option.dataset.service) {
            serviceSelect.value = option.dataset.service;
        }
    }
    doctorSelect.addEventListener("change", syncServiceWithDoctor);

    // ج) قراءة الطبيب من الرابط: appointment.html?doctor=sara
    const params = new URLSearchParams(window.location.search);
    const doctorFromUrl = params.get("doctor");
    if (doctorFromUrl && doctorSelect.querySelector('option[value="' + doctorFromUrl + '"]')) {
        doctorSelect.value = doctorFromUrl;
        syncServiceWithDoctor();
    }

    // د) تلوين الحقول الخاطئة بعد أول محاولة إرسال
    form.addEventListener("invalid", function () {
        form.classList.add("was-validated");
    }, true);

    // هـ) عند الإرسال: لا نرسل لخادم، بل نعرض تذكرة تأكيد
    // (حدث submit لا يحدث إلا إذا كانت كل الحقول required صحيحة)
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#fullname").value.trim();
        const period = form.querySelector('input[name="period"]:checked').value;
        const doctorText = doctorSelect.value ? doctorSelect.selectedOptions[0].textContent : "أول طبيب متاح";
        const date = new Date(dateInput.value + "T00:00");
        const dateText = date.toLocaleDateString("ar", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

        // textContent تكتب النص كما هو (أكثر أماناً من innerHTML)
        document.querySelector("#c-ref").textContent = "MB-" + Math.floor(10000 + Math.random() * 90000);
        document.querySelector("#c-name").textContent = name;
        document.querySelector("#c-service").textContent = serviceSelect.value;
        document.querySelector("#c-doctor").textContent = doctorText;
        document.querySelector("#c-date").textContent = dateText + "، الفترة " + period;

        formCard.classList.add("is-hidden");
        confirmBox.classList.remove("is-hidden");
        confirmBox.focus();
    });

    // و) زر «حجز موعد آخر» يعيد النموذج فارغاً
    document.querySelector("#new-booking").addEventListener("click", function () {
        form.reset();
        form.classList.remove("was-validated");
        confirmBox.classList.add("is-hidden");
        formCard.classList.remove("is-hidden");
        document.querySelector("#fullname").focus();
    });

    form.addEventListener("reset", function () {
        form.classList.remove("was-validated");
    });
}
