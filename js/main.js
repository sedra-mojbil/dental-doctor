if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");

    if (menuToggle && mainNav) {
        const icon = menuToggle.querySelector("i");

        const setMenuState = (isOpen) => {
            mainNav.classList.toggle("is-open", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-xmark", isOpen);
            }
        };

        menuToggle.addEventListener("click", (event) => {
            event.stopPropagation();
            const isOpen = !mainNav.classList.contains("is-open");
            setMenuState(isOpen);
        });

        mainNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => setMenuState(false));
        });

        document.addEventListener("click", (event) => {
            if (mainNav.classList.contains("is-open") && !event.target.closest(".site-header")) {
                setMenuState(false);
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
                setMenuState(false);
                menuToggle.focus();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768 && mainNav.classList.contains("is-open")) {
                setMenuState(false);
            }
        });
    }

    const currentPage = window.location.pathname.split("/").filter(Boolean).pop() || "index.html";
    document.querySelectorAll(".nav-link").forEach((link) => {
        const hrefPage = (link.getAttribute("href") || "").split("/").filter(Boolean).pop();
        if (hrefPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (typeof AOS !== "undefined" && document.querySelector("[data-aos]")) {
        AOS.init({
            duration: 700,
            once: true,
            disable: prefersReducedMotion
        });
    }

    if (typeof Swiper !== "undefined" && document.querySelector(".swiper")) {
        new Swiper(".swiper", {
            direction: "horizontal",
            loop: false,
            slidesPerView: 1,
            spaceBetween: 24,
            pagination: {
                el: ".swiper-pagination",
                clickable: true
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev"
            }
        });
    }

    if (typeof GLightbox !== "undefined" && document.querySelector(".glightbox")) {
        GLightbox({
            selector: ".glightbox"
        });
    }

    // Lightbox المعرض
    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImg = document.getElementById("lightboxImage");
    const closeLightboxBtn = document.getElementById("closeLightboxBtn");

    function openLightbox(src, altText = "") {
        if (!lightbox || !lightboxImg || !src) return;
        lightboxImg.src = src;
        lightboxImg.alt = altText;
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        if (lightboxImg) {
            lightboxImg.src = "";
            lightboxImg.alt = "";
        }
        document.body.style.overflow = "";
    }

    document.addEventListener("click", (e) => {
        const btn = e.target.closest(".gallery-only-btn");
        if (btn) {
            const imgEl = btn.querySelector("img");
            const imgSrc = btn.getAttribute("data-img") || imgEl?.getAttribute("src") || "";
            const imgAlt = imgEl?.getAttribute("alt") || "";
            openLightbox(imgSrc, imgAlt);
            return;
        }

        if (e.target.closest("[data-close-lightbox]") || e.target.closest("#closeLightboxBtn")) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox?.classList.contains("is-open")) {
            closeLightbox();
        }
    });
});

const simpleBookingForm = document.getElementById("simple-booking-form");
const simpleBookingMsg = document.getElementById("simple-booking-msg");

if (simpleBookingForm && simpleBookingMsg) {
    simpleBookingForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = simpleBookingForm.elements["name"]?.value.trim() || "";
        const phone = simpleBookingForm.elements["phone"]?.value.trim() || "";
        const service = simpleBookingForm.elements["service"]?.value || "زراعة اسنان";

        simpleBookingMsg.classList.remove("is-error", "is-success");

        if (!name || !phone) {
            simpleBookingMsg.textContent = "يرجى إدخال الاسم ورقم الجوال.";
            simpleBookingMsg.classList.add("is-error");
            return;
        }

        const text = `طلب حجز موعد — د. ليان المنصور\nالاسم: ${name}\nرقم الجوال: ${phone}\nالخدمة المطلوبة: ${service}`;
        const whatsappUrl = `https://wa.me/966500000000?text=${encodeURIComponent(text)}`;

        simpleBookingMsg.textContent = "شكرا لكم تم تسجيل البيانات بنجاح";
        simpleBookingMsg.classList.add("is-success");

        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        simpleBookingForm.reset();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const clinicBookingForm = document.getElementById("clinic-booking-form");
    const bookingStatus = document.getElementById("booking-status");
    const submitBtn = document.getElementById("booking-submit-btn");

    // اختياري: إذا أردت إرسال نسخة مباشرة إلى البريد عبر Web3Forms ضع المفتاح هنا
    const WEB3FORMS_ACCESS_KEY = "";

    const setBookingFeedback = (message, type) => {
        if (!bookingStatus) return;
        bookingStatus.textContent = message;
        bookingStatus.classList.remove("is-error", "is-success");
        if (type) {
            bookingStatus.classList.add(type);
        }
    };

    const isValidPhone = (phoneValue) => {
        const digitsOnly = phoneValue.replace(/\D/g, "");
        return digitsOnly.length >= 9 && digitsOnly.length <= 15;
    };

    if (clinicBookingForm) {
        clinicBookingForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const name = clinicBookingForm.elements["name"]?.value.trim() || "";
            const phone = clinicBookingForm.elements["phone"]?.value.trim() || "";
            const service = clinicBookingForm.elements["service"]?.value.trim() || "زراعة اسنان";

            if (!name) {
                setBookingFeedback("يرجى إدخال الاسم.", "is-error");
                clinicBookingForm.elements["name"]?.focus();
                return;
            }

            if (!phone || !isValidPhone(phone)) {
                setBookingFeedback("يرجى إدخال رقم جوال صحيح.", "is-error");
                clinicBookingForm.elements["phone"]?.focus();
                return;
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = "جاري الإرسال...";
            }

            const bookingPayload = {
                name,
                phone,
                service,
                submittedAt: new Date().toISOString()
            };

            try {
                sessionStorage.setItem("clinicLatestBooking", JSON.stringify(bookingPayload));
            } catch (_) {
                // تجاهل خطأ التخزين في المتصفحات المقيدة
            }

            if (WEB3FORMS_ACCESS_KEY) {
                try {
                    await fetch("https://api.web3forms.com/submit", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            access_key: WEB3FORMS_ACCESS_KEY,
                            subject: `حجز موعد جديد — ${name}`,
                            from_name: "موقع عيادة د. ليان المنصور",
                            name,
                            phone,
                            service
                        })
                    });
                } catch (_) {
                    // يكمل مسار التأكيد حتى في حال تعذر الإرسال الخلفي
                }
            }

            const whatsappText = `طلب حجز موعد — د. ليان المنصور\nالاسم: ${name}\nرقم الجوال: ${phone}\nالخدمة المطلوبة: ${service}`;
            const whatsappUrl = `https://wa.me/966500000000?text=${encodeURIComponent(whatsappText)}`;

            setBookingFeedback("شكرا لكم تم تسجيل البيانات بنجاح", "is-success");
            clinicBookingForm.reset();

            try {
                window.open(whatsappUrl, "_blank", "noopener,noreferrer");
            } catch (_) {
                // تجاهل منع النوافذ المنبثقة
            }

            window.location.href = "thank-you.html";
        });
    }

    // تعبئة ملخص التأكيد في صفحة thank-you.html إن وُجدت
    const summaryContainer = document.getElementById("thank-you-summary");
    const whatsappConfirmBtn = document.getElementById("thank-you-whatsapp-btn");

    if (summaryContainer) {
        let savedBooking = null;
        try {
            const raw = sessionStorage.getItem("clinicLatestBooking");
            if (raw) {
                savedBooking = JSON.parse(raw);
            }
        } catch (_) {
            savedBooking = null;
        }

        if (savedBooking && (savedBooking.name || savedBooking.phone || savedBooking.service)) {
            const nameEl = document.createElement("p");
            const nameLabel = document.createElement("strong");
            nameLabel.textContent = "الاسم: ";
            nameEl.appendChild(nameLabel);
            nameEl.appendChild(document.createTextNode(savedBooking.name || "-"));

            const phoneEl = document.createElement("p");
            const phoneLabel = document.createElement("strong");
            phoneLabel.textContent = "رقم الجوال: ";
            phoneEl.appendChild(phoneLabel);
            phoneEl.appendChild(document.createTextNode(savedBooking.phone || "-"));

            const serviceEl = document.createElement("p");
            const serviceLabel = document.createElement("strong");
            serviceLabel.textContent = "الخدمة المطلوبة: ";
            serviceEl.appendChild(serviceLabel);
            serviceEl.appendChild(document.createTextNode(savedBooking.service || "-"));

            summaryContainer.replaceChildren(nameEl, phoneEl, serviceEl);

            if (whatsappConfirmBtn) {
                const msg = `طلب حجز موعد — د. ليان المنصور\nالاسم: ${savedBooking.name || ""}\nرقم الجوال: ${savedBooking.phone || ""}\nالخدمة المطلوبة: ${savedBooking.service || ""}`;
                whatsappConfirmBtn.href = `https://wa.me/966500000000?text=${encodeURIComponent(msg)}`;
            }
        } else {
            const fallbackEl = document.createElement("p");
            fallbackEl.textContent = "تم تسجيل طلبك، وسيتواصل معك فريق العيادة لتأكيد الموعد.";
            summaryContainer.replaceChildren(fallbackEl);
        }
    }
});