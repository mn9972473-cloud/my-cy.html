// ===== الآلة الحاسبة - المهمة 01 =====

// عناصر شاشة العرض
const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

// المتغيرات التي تحفظ حالة الآلة الحاسبة
let currentValue = "0";     // الرقم الذي يكتبه المستخدم الآن
let previousValue = "";     // الرقم الأول قبل اختيار العملية
let operator = null;        // العملية المختارة (+ - * /)
let startNewNumber = false; // هل نبدأ رقمًا جديدًا بعد الضغط على = ؟

// رموز العمليات كما تظهر على الشاشة
const symbols = {
    "+": "+",
    "-": "−",
    "*": "×",
    "/": "÷"
};

// تحديث شاشة العرض
function updateDisplay() {
    currentDisplay.textContent = currentValue;

    if (operator !== null) {
        previousDisplay.textContent = `${previousValue} ${symbols[operator]}`;
    } else {
        previousDisplay.textContent = "";
    }
}

// إضافة رقم
function appendNumber(number) {
    // إذا كانت النتيجة ظاهرة أو الشاشة فيها خطأ نبدأ من جديد
    if (startNewNumber || currentValue === "خطأ") {
        currentValue = "0";
        startNewNumber = false;
    }

    // نحدد طول الرقم حتى لا يخرج من الشاشة
    if (currentValue.length >= 12) {
        return;
    }

    if (currentValue === "0") {
        currentValue = number;
    } else {
        currentValue = currentValue + number;
    }

    updateDisplay();
}

// إضافة الفاصلة العشرية
function appendDot() {
    if (startNewNumber || currentValue === "خطأ") {
        currentValue = "0";
        startNewNumber = false;
    }

    // لا نسمح بأكثر من فاصلة واحدة في الرقم
    if (!currentValue.includes(".")) {
        currentValue = currentValue + ".";
    }

    updateDisplay();
}

// اختيار عملية حسابية
function chooseOperator(op) {
    if (currentValue === "خطأ") {
        return;
    }

    // إذا كانت هناك عملية سابقة نحسبها أولًا (مثل 2 + 3 + ...)
    if (operator !== null && !startNewNumber) {
        calculate();
    }

    previousValue = currentValue;
    operator = op;
    startNewNumber = true;
    updateDisplay();
}

// حساب النتيجة
function calculate() {
    if (operator === null) {
        return;
    }

    const a = parseFloat(previousValue);
    const b = parseFloat(currentValue);
    let result;

    switch (operator) {
        case "+":
            result = a + b;
            break;
        case "-":
            result = a - b;
            break;
        case "*":
            result = a * b;
            break;
        case "/":
            if (b === 0) {
                result = "خطأ"; // لا يمكن القسمة على صفر
            } else {
                result = a / b;
            }
            break;
    }

    if (result === "خطأ") {
        currentValue = "خطأ";
    } else {
        // نقرّب النتيجة حتى نتجنب أرقامًا مثل 0.30000000000000004
        currentValue = String(parseFloat(result.toFixed(10)));
    }

    operator = null;
    previousValue = "";
    startNewNumber = true;
    updateDisplay();
}

// النسبة المئوية: تقسيم الرقم على 100
function percent() {
    if (currentValue === "خطأ") {
        return;
    }

    currentValue = String(parseFloat(currentValue) / 100);
    updateDisplay();
}

// مسح كل شيء
function clearAll() {
    currentValue = "0";
    previousValue = "";
    operator = null;
    startNewNumber = false;
    updateDisplay();
}

// حذف آخر رقم
function deleteLast() {
    if (startNewNumber || currentValue === "خطأ") {
        currentValue = "0";
        startNewNumber = false;
    } else if (currentValue.length === 1) {
        currentValue = "0";
    } else {
        currentValue = currentValue.slice(0, -1);
    }

    updateDisplay();
}

// ===== اختصارات لوحة المفاتيح =====
document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (key >= "0" && key <= "9") {
        appendNumber(key);
    } else if (key === ".") {
        appendDot();
    } else if (key === "+" || key === "-" || key === "*" || key === "/") {
        event.preventDefault(); // حتى لا يفتح المتصفح البحث عند الضغط على /
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Escape") {
        clearAll();
    } else if (key === "Backspace") {
        deleteLast();
    } else if (key === "%") {
        percent();
    }
});
