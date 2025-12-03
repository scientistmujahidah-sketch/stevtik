// cth2.js - dipisahkan dari cth2.html

// Toggle Sidebar
function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    if (sidebar.style.width === "250px") {
        sidebar.style.width = "0";
    } else {
        sidebar.style.width = "250px";
    }
}

// Show specific page and hide others
function showPage(pageId) {
    // Hide all pages
    const pages = document.getElementsByClassName('page');
    for (let i = 0; i < pages.length; i++) {
        pages[i].classList.remove('active-page');
    }

    // Show the selected page
    const target = document.getElementById(pageId);
    if (target) {
        target.classList.add('active-page');
    }

    // Close sidebar if open
    const sidebar = document.getElementById("sidebar");
    if (sidebar) sidebar.style.width = "0";

    // Scroll to top
    window.scrollTo(0, 0);

    // Reset tabs to first tab inside the newly shown page (if any)
    try {
        const pageEl = document.getElementById(pageId);
        const firstTabButton = pageEl ? pageEl.querySelector('.tab-button') : null;
        if (firstTabButton) {
            firstTabButton.click();
        }
    } catch (e) {
        console.warn('showPage: error while resetting tabs', e);
    }
}

// Tab Functionality
function openTab(evt, tabName) {
    // Declare all variables
    let i, tabcontent, tabbuttons;

    // Get all elements with class="tab-content" and hide them
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].classList.remove("active");
    }

    // Get all elements with class="tab-button" and remove the class "active"
    tabbuttons = document.getElementsByClassName("tab-button");
    for (i = 0; i < tabbuttons.length; i++) {
        tabbuttons[i].classList.remove("active");
    }

    // Debug/logging to help diagnose issues (console + on-page pane)
    appendLog('openTab called for: ' + tabName + ' (evt: ' + (!!evt) + ')');

    // Show the current tab, and add an "active" class to the button that opened the tab
    const tabEl = document.getElementById(tabName);
    if (tabEl) {
        tabEl.classList.add("active");
        appendLog('openTab: element found and activated: ' + tabName);
    } else {
        appendLog('openTab WARNING: tab element not found for id: ' + tabName);
        console.warn('openTab: tab element not found for id:', tabName);
    }
    if (evt && evt.currentTarget) evt.currentTarget.classList.add("active");
}

// Append message to on-page debug panel (if exists) and to console
function appendLog(message) {
    try {
        console.log(message);
        const logEl = document.getElementById('debug-log');
        if (logEl) {
            const time = new Date().toLocaleTimeString();
            const entry = document.createElement('div');
            entry.textContent = '[' + time + '] ' + message;
            logEl.appendChild(entry);
            // keep scroll at bottom
            logEl.scrollTop = logEl.scrollHeight;
        }
    } catch (e) {
        console.log('appendLog error', e);
    }
}

// Form Submission Handler
document.addEventListener('DOMContentLoaded', function() {
    const contactForm2 = document.getElementById('contactForm2');
    if (contactForm2) {
        contactForm2.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Terima kasih! Pesan Anda telah berhasil dikirim.');
            contactForm2.reset();
        });
    }
});
