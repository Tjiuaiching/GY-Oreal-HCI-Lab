
console.log("GY'Oreal website loaded");

/* Mobile menu */
var menuButton = document.getElementById("menu-button");
var mainNav = document.getElementById("main-nav");

if (menuButton) {
    menuButton.addEventListener("click", function () {
        mainNav.classList.toggle("show-menu");
    });
}

/* Gallery filter */
var filterButtons = document.getElementsByClassName("filter-button");
var productItems = document.getElementsByClassName("product-item");

for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
        var selectedCategory = this.getAttribute("data-filter");

        for (var j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove("active-filter");
        }

        this.classList.add("active-filter");

        for (var k = 0; k < productItems.length; k++) {
            var productCategory = productItems[k].getAttribute("data-category");

            if (selectedCategory === "all" || selectedCategory === productCategory) {
                productItems[k].style.display = "flex";
            } else {
                productItems[k].style.display = "none";
            }
        }
    });
}

/* Tips pagination */
var pageButtons = document.getElementsByClassName("page-button");
var articleItems = document.getElementsByClassName("article-item");

function showArticlePage(pageName) {
    for (var i = 0; i < articleItems.length; i++) {
        if (pageName === "one" && articleItems[i].classList.contains("page-one")) {
            articleItems[i].style.display = "flex";
        } else if (pageName === "two" && articleItems[i].classList.contains("page-two")) {
            articleItems[i].style.display = "flex";
        } else {
            articleItems[i].style.display = "none";
        }
    }
}

if (pageButtons.length > 0) {
    showArticlePage("one");

    for (var i = 0; i < pageButtons.length; i++) {
        pageButtons[i].addEventListener("click", function () {
            var pageName = this.getAttribute("data-page");

            for (var j = 0; j < pageButtons.length; j++) {
                pageButtons[j].classList.remove("active-page");
            }

            this.classList.add("active-page");
            showArticlePage(pageName);
            window.scrollTo(0, 0);
        });
    }
}

/* Modal for terms, privacy, and success */
var modalBackground = document.getElementById("modal-background");
var modalTitle = document.getElementById("modal-title");
var modalTextOne = document.getElementById("modal-text-one");
var modalTextTwo = document.getElementById("modal-text-two");
var modalClose = document.getElementById("modal-close");
var modalContinue = document.getElementById("modal-continue");
var modalOpenButtons = document.getElementsByClassName("modal-open");
var currentModalType = "";

function openModal(modalType) {
    if (!modalBackground) {
        return;
    }

    currentModalType = modalType;

    if (modalType === "terms") {
        modalTitle.innerHTML = "Terms and Conditions";
        modalTextOne.innerHTML = "By subscribing to GY’Oreal newsletter, users agree to receive beauty tips, product updates, promotional information, and related brand content by email.";
        modalTextTwo.innerHTML = "Users must provide accurate personal information and may unsubscribe from the newsletter at any time.";
        modalContinue.innerHTML = "Continue";
    } else if (modalType === "privacy") {
        modalTitle.innerHTML = "Privacy Policy";
        modalTextOne.innerHTML = "GY’Oreal respects user privacy. The information submitted through the subscription form is used only for newsletter communication and product updates.";
        modalTextTwo.innerHTML = "User information will not be sold to unrelated third parties.";
        modalContinue.innerHTML = "Continue";
    } else if (modalType === "success") {
        modalTitle.innerHTML = "Subscription Successful";
        modalTextOne.innerHTML = "Thank you for subscribing. You will receive beauty tips, exclusive offers, and product launch updates.";
        modalTextTwo.innerHTML = "Click the button below to return to the home page.";
        modalContinue.innerHTML = "Back to Home";
    }

    modalBackground.style.display = "flex";
}

function closeModal() {
    if (modalBackground) {
        modalBackground.style.display = "none";
    }
}

for (var i = 0; i < modalOpenButtons.length; i++) {
    modalOpenButtons[i].addEventListener("click", function () {
        var modalType = this.getAttribute("data-modal");
        this.classList.add("visited-modal");
        openModal(modalType);
    });
}

if (modalClose) {
    modalClose.addEventListener("click", closeModal);
}

if (modalContinue) {
    modalContinue.addEventListener("click", function () {
        if (currentModalType === "success") {
            window.location.href = "index.html";
        } else {
            closeModal();
        }
    });
}

if (modalBackground) {
    modalBackground.addEventListener("click", function (event) {
        if (event.target === modalBackground) {
            closeModal();
        }
    });
}

/* Subscription validation */
var subscriptionForm = document.getElementById("subscription-form");

if (subscriptionForm) {
    subscriptionForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var fullName = document.getElementById("full-name-input").value.trim();
        var email = document.getElementById("email-input").value.trim();
        var category = document.getElementById("category-input").value;
        var weekly = document.getElementById("weekly-input").checked;
        var monthly = document.getElementById("monthly-input").checked;
        var terms = document.getElementById("terms-input").checked;

        var nameError = document.getElementById("name-error");
        var emailError = document.getElementById("email-error");
        var categoryError = document.getElementById("category-error");
        var frequencyError = document.getElementById("frequency-error");
        var termsError = document.getElementById("terms-error");

        nameError.innerHTML = "";
        emailError.innerHTML = "";
        categoryError.innerHTML = "";
        frequencyError.innerHTML = "";
        termsError.innerHTML = "";

        var valid = true;

        if (fullName === "") {
            nameError.innerHTML = "Full name is required.";
            valid = false;
        } else if (fullName.indexOf(" ") === -1) {
            nameError.innerHTML = "Please enter at least two words for your full name.";
            valid = false;
        }

        if (email === "") {
            emailError.innerHTML = "Email address is required.";
            valid = false;
        } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
            emailError.innerHTML = "Email must contain @ and . characters.";
            valid = false;
        }

        if (category === "") {
            categoryError.innerHTML = "Please select a preferred product category.";
            valid = false;
        }

        if (weekly === false && monthly === false) {
            frequencyError.innerHTML = "Please choose newsletter frequency.";
            valid = false;
        }

        if (terms === false) {
            termsError.innerHTML = "Please agree to the Terms and Conditions and Privacy Policy.";
            valid = false;
        }

        if (valid === true) {
            subscriptionForm.reset();
            openModal("success");
        }
    });
}
