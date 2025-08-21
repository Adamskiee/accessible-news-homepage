class NewsHomepage {
    constructor() {
        this.elements = {
            mobileMenuBtn: document.getElementById("menu-btn"),
            mobileMenuDialogCloseBtn: document.getElementById("close-btn"),
            mobileMenuDialog: document.getElementById("mobile-menu")
        }

        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        this.elements.mobileMenuBtn.addEventListener("click", () => {
            this.elements.mobileMenuDialog.showModal();
            this.elements.mobileMenuBtn.setAttribute("aria-expanded", "true");
            this.elements.mobileMenuDialogCloseBtn.focus();
        })
        this.elements.mobileMenuDialogCloseBtn.addEventListener("click", () => {
            this.elements.mobileMenuDialog.close();
            this.elements.mobileMenuBtn.setAttribute("aria-expanded", "false");
            this.elements.mobileMenuBtn.focus();
        })
        this.elements.mobileMenuDialog.addEventListener("close", () => {
            this.elements.mobileMenuBtn.setAttribute("aria-expanded", "false");
            this.elements.mobileMenuBtn.focus();
        })
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new NewsHomepage();
})