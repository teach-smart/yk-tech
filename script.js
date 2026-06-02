// ============================
// STPCMS WORKING SCRIPT
// ============================

// PAGE SWITCHING
function showPage(page) {
    document.querySelectorAll(".page").forEach(p => {
        p.classList.remove("active");
    });

    const target = document.getElementById("page-" + page);
    if (target) {
        target.classList.add("active");
    }
}

// ADMIN LOGIN
function adminLogin() {
    const u = document.getElementById("adminUser")?.value;
    const p = document.getElementById("adminPass")?.value;

    if (u && p) {
        showPage("dashboard-admin");
        showToast("Admin Login Successful");
    } else {
        showToast("Invalid Admin Login");
    }
}

// TEACHER LOGIN
function teacherLogin() {
    const e = document.getElementById("teacherEmail")?.value;
    const p = document.getElementById("teacherPass")?.value;

    if (e && p) {
        showPage("dashboard-teacher");
        showToast("Teacher Login Successful");
    } else {
        showToast("Invalid Teacher Login");
    }
}

// STUDENT / PARENT DASHBOARD
function showDashboard(role) {
    showPage("dashboard-" + role);
    showToast(role + " Login Successful");
}

// ADMIN SECTION LOADING
function loadAdminSection(section) {
    const box = document.getElementById("dashContent");
    if (box) {
        box.innerHTML = `<h2>${section}</h2><p>Loading ${section} content...</p>`;
    }
}

// DARK MODE
function toggleDark() {
    document.body.classList.toggle("dark-mode");
}

// TOAST MESSAGE
function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.innerText = msg;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// SIDEBAR TOGGLE
function toggleSidebar() {
    document.getElementById("adminSidebar")?.classList.toggle("hide");
}

// LOGOUT
function logoutConfirm() {
    if (confirm("Are you sure you want to logout?")) {
        showPage("home");
    }
}
