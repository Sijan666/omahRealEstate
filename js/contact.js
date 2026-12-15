/* contact page: inquiry form validation and FAQ accordion */
(function () {
    const form = document.getElementById("inquiryForm");
    const success = document.getElementById("formSuccess");
    const successText = document.getElementById("formSuccessText");
    const submitBtn = document.getElementById("submitBtn");

    if (form) {
        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const phoneInput = document.getElementById("whatsappNumber");
        const serviceInput = document.getElementById("service");
        const messageInput = document.getElementById("message");

        const fields = [
            {
                input: nameInput,
                error: document.getElementById("nameError"),
                validate: (value) => value.trim().length >= 2
            },
            {
                input: emailInput,
                error: document.getElementById("emailError"),
                validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
            },
            {
                input: phoneInput,
                error: document.getElementById("phoneError"),
                validate: (value) => {
                    const digits = value.replace(/\D/g, "");
                    return digits.length >= 9 && digits.length <= 15;
                }
            },
            {
                input: serviceInput,
                error: document.getElementById("serviceError"),
                validate: (value) => value !== ""
            },
            {
                input: messageInput,
                error: document.getElementById("messageError"),
                validate: (value) => value.trim().length >= 10
            }
        ].filter((field) => field.input);

        const setFieldState = (field, isValid) => {
            field.input.classList.toggle("isInvalid", !isValid);
            field.input.setAttribute("aria-invalid", String(!isValid));

            if (field.error) {
                field.error.classList.toggle("isVisible", !isValid);
            }
        };

        const validateField = (field) => {
            const isValid = field.validate(field.input.value);
            setFieldState(field, isValid);
            return isValid;
        };

        fields.forEach((field) => {
            field.input.addEventListener("blur", () => validateField(field));
            field.input.addEventListener("input", () => {
                if (field.input.classList.contains("isInvalid")) {
                    validateField(field);
                }
            });
            field.input.addEventListener("change", () => {
                if (field.input.classList.contains("isInvalid")) {
                    validateField(field);
                }
            });
        });

        const params = new URLSearchParams(window.location.search);
        const propertyName = params.get("property");

        if (propertyName) {
            if (serviceInput) {
                serviceInput.value = "Konsultasi Properti";
            }
            if (messageInput) {
                messageInput.value =
                    "Halo Omah, saya ingin bertanya tentang properti " + propertyName + ".";
            }
        }

        form.addEventListener("submit", (event) => {
            event.preventDefault();

            let firstInvalid = null;

            fields.forEach((field) => {
                const isValid = validateField(field);

                if (!isValid && !firstInvalid) {
                    firstInvalid = field.input;
                }
            });

            if (success) {
                success.classList.remove("isVisible");
            }

            if (firstInvalid) {
                firstInvalid.focus();
                return;
            }

            const firstName = nameInput.value.trim().split(/\s+/)[0];
            const originalLabel = submitBtn ? submitBtn.innerHTML : "";

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Mengirim... <i class="fa-solid fa-spinner fa-spin"></i>';
            }

            window.setTimeout(() => {
                if (success && successText) {
                    successText.textContent =
                        "Terima kasih, " +
                        firstName +
                        "! Pesanmu sudah kami terima. Tim Omah akan menghubungi kamu dalam 1x24 jam.";
                    success.classList.add("isVisible");
                    success.scrollIntoView({ behavior: "smooth", block: "center" });
                }

                form.reset();
                fields.forEach((field) => setFieldState(field, true));

                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalLabel;
                }
            }, 900);
        });
    }

    const faqItems = document.querySelectorAll(".faqItem");

    if (faqItems.length) {
        faqItems.forEach((item) => {
            const question = item.querySelector(".faqQuestion");

            if (!question) {
                return;
            }

            question.addEventListener("click", () => {
                const isActive = item.classList.contains("faqActive");

                faqItems.forEach((other) => {
                    other.classList.remove("faqActive");
                    const otherQuestion = other.querySelector(".faqQuestion");

                    if (otherQuestion) {
                        otherQuestion.setAttribute("aria-expanded", "false");
                    }
                });

                if (!isActive) {
                    item.classList.add("faqActive");
                    question.setAttribute("aria-expanded", "true");
                }
            });
        });
    }
})();
