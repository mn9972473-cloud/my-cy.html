// ===== أداة اختيار الألوان - المهمة 02 =====

// 1. اختيار العناصر من الصفحة
const preview = document.querySelector("#preview");
const previewText = document.querySelector("#previewText");

const redSlider = document.querySelector("#red");
const greenSlider = document.querySelector("#green");
const blueSlider = document.querySelector("#blue");

const redValue = document.querySelector("#redValue");
const greenValue = document.querySelector("#greenValue");
const blueValue = document.querySelector("#blueValue");

const hexInput = document.querySelector("#hexInput");
const copyBtn = document.querySelector("#copyBtn");
const rgbText = document.querySelector("#rgbText");
const applyBtn = document.querySelector("#applyBtn");
const resetBtn = document.querySelector("#resetBtn");
const presets = document.querySelector("#presets");

// 2. تحويل رقم (0 - 255) إلى خانتين بنظام HEX
function toHex(number) {
    return Number(number).toString(16).padStart(2, "0").toUpperCase();
}

// تحويل قيم RGB إلى كود HEX مثل #FF6B6B
function rgbToHex(r, g, b) {
    return "#" + toHex(r) + toHex(g) + toHex(b);
}

// 3. تحديث كل شيء حسب قيم المنزلقات
function updateColor() {
    const r = redSlider.value;
    const g = greenSlider.value;
    const b = blueSlider.value;

    const hex = rgbToHex(r, g, b);
    const rgb = `rgb(${r}, ${g}, ${b})`;

    // تحديث المعاينة
    preview.style.backgroundColor = rgb;
    previewText.textContent = hex;

    // تحديث الأرقام بجانب المنزلقات
    redValue.textContent = r;
    greenValue.textContent = g;
    blueValue.textContent = b;

    // تحديث حقل HEX ونص RGB
    hexInput.value = hex;
    hexInput.classList.remove("error");
    rgbText.textContent = rgb;

    // إذا كان اللون فاتحًا نجعل نص المعاينة داكنًا
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    if (brightness > 160) {
        preview.classList.add("light");
    } else {
        preview.classList.remove("light");
    }

    // تمييز اللون الجاهز إذا كان هو نفسه اللون الحالي
    const swatches = presets.querySelectorAll(".swatch");
    swatches.forEach(function (swatch) {
        if (swatch.dataset.color === hex) {
            swatch.classList.add("selected");
        } else {
            swatch.classList.remove("selected");
        }
    });
}

// 4. وضع لون HEX على المنزلقات
function setHexColor(hex) {
    redSlider.value = parseInt(hex.slice(1, 3), 16);
    greenSlider.value = parseInt(hex.slice(3, 5), 16);
    blueSlider.value = parseInt(hex.slice(5, 7), 16);
    updateColor();
}

// 5. حدث input على المنزلقات: يتغير اللون لحظيًا أثناء السحب
redSlider.addEventListener("input", updateColor);
greenSlider.addEventListener("input", updateColor);
blueSlider.addEventListener("input", updateColor);

// 6. كتابة كود HEX يدويًا
hexInput.addEventListener("input", function () {
    let value = hexInput.value.trim();

    // إضافة # إذا نسيها المستخدم
    if (!value.startsWith("#")) {
        value = "#" + value;
    }

    // نتحقق أن الكود صحيح: # ثم 6 خانات من 0-9 أو A-F
    const isValid = /^#[0-9A-Fa-f]{6}$/.test(value);

    if (isValid) {
        setHexColor(value.toUpperCase());
    } else {
        hexInput.classList.add("error");
    }
});

// 7. نسخ كود HEX
copyBtn.addEventListener("click", function () {
    navigator.clipboard.writeText(hexInput.value)
        .then(function () {
            copyBtn.textContent = "تم النسخ ✓";
            copyBtn.classList.add("copied");
        })
        .catch(function () {
            // إذا لم يسمح المتصفح بالنسخ نحدد النص حتى ينسخه المستخدم بنفسه
            hexInput.select();
            copyBtn.textContent = "انسخ يدويًا";
        });

    // إرجاع نص الزر بعد ثانيتين
    setTimeout(function () {
        copyBtn.textContent = "نسخ";
        copyBtn.classList.remove("copied");
    }, 2000);
});

// 8. تطبيق اللون على خلفية الصفحة
applyBtn.addEventListener("click", function () {
    document.body.style.backgroundColor = rgbText.textContent;
});

// إعادة الخلفية الأصلية (نحذف التنسيق المباشر فترجع خلفية ملف CSS)
resetBtn.addEventListener("click", function () {
    document.body.style.backgroundColor = "";
});

// 9. الألوان الجاهزة (تفويض الأحداث: مستمع واحد على الحاوية)
presets.addEventListener("click", function (e) {
    if (e.target.classList.contains("swatch")) {
        setHexColor(e.target.dataset.color);
    }
});

// تشغيل التحديث أول مرة عند فتح الصفحة
updateColor();
