// ===== تطبيق قائمة المهام - المهمة 01 =====

// 1. اختيار العناصر من الصفحة
const addForm = document.querySelector("#addForm");
const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");
const emptyState = document.querySelector("#emptyState");
const emptyText = document.querySelector("#emptyText");
const remaining = document.querySelector("#remaining");
const filters = document.querySelector("#filters");
const clearCompleted = document.querySelector("#clearCompleted");

// الفلتر الحالي: all أو active أو completed
let currentFilter = "all";

// 2. إنشاء عنصر مهمة جديد
function createTodo(text) {
    const li = document.createElement("li");
    li.className = "todo-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = text; // نستخدم textContent وليس innerHTML لأن النص كتبه المستخدم

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "✕";
    deleteBtn.title = "حذف المهمة";

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    return li;
}

// 3. إضافة مهمة عند إرسال النموذج (زر إضافة أو مفتاح Enter)
addForm.addEventListener("submit", function (e) {
    e.preventDefault(); // حتى لا تُعاد تحميل الصفحة

    const text = todoInput.value.trim();

    // لا نضيف مهمة فارغة
    if (text === "") {
        todoInput.classList.add("error");
        return;
    }

    todoList.appendChild(createTodo(text));
    todoInput.value = "";
    todoInput.focus();
    updateApp();
});

// إزالة شكل الخطأ عند الكتابة
todoInput.addEventListener("input", function () {
    todoInput.classList.remove("error");
});

// 4. تفويض الأحداث: مستمع واحد على القائمة لكل المهام
todoList.addEventListener("click", function (e) {
    const li = e.target.closest("li");

    // زر الحذف
    if (e.target.classList.contains("delete-btn")) {
        li.remove();
        updateApp();
    }

    // مربع الاختيار (إكمال المهمة)
    if (e.target.type === "checkbox") {
        li.classList.toggle("completed");
        updateApp();
    }
});

// 5. أزرار الفلترة
filters.addEventListener("click", function (e) {
    if (!e.target.classList.contains("filter-btn")) {
        return;
    }

    // إزالة active من كل الأزرار ثم إضافتها للزر المضغوط
    const buttons = filters.querySelectorAll(".filter-btn");
    buttons.forEach(function (btn) {
        btn.classList.remove("active");
    });
    e.target.classList.add("active");

    currentFilter = e.target.dataset.filter;
    updateApp();
});

// 6. حذف كل المهام المكتملة
clearCompleted.addEventListener("click", function () {
    const completedItems = todoList.querySelectorAll(".completed");
    completedItems.forEach(function (item) {
        item.remove();
    });
    updateApp();
});

// 7. تحديث الفلترة والعداد ورسالة عدم وجود مهام
function updateApp() {
    const items = todoList.querySelectorAll(".todo-item");
    let activeCount = 0;
    let visibleCount = 0;

    items.forEach(function (item) {
        const isCompleted = item.classList.contains("completed");

        if (!isCompleted) {
            activeCount++;
        }

        // هل تظهر المهمة حسب الفلتر الحالي؟
        let show = true;
        if (currentFilter === "active" && isCompleted) {
            show = false;
        } else if (currentFilter === "completed" && !isCompleted) {
            show = false;
        }

        if (show) {
            item.classList.remove("hidden");
            visibleCount++;
        } else {
            item.classList.add("hidden");
        }
    });

    remaining.textContent = activeCount;

    // إظهار الرسالة عندما لا توجد مهام ظاهرة
    if (visibleCount === 0) {
        if (items.length === 0) {
            emptyText.textContent = "لا توجد مهام بعد. أضف مهمة من الأعلى!";
        } else {
            emptyText.textContent = "لا توجد مهام في هذا القسم.";
        }
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
    }
}

// تشغيل التحديث أول مرة عند فتح الصفحة
updateApp();
