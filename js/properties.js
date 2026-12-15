/* properties page: filtering, load more, and detail modal */
(function () {
    const grid = document.getElementById("propertyGrid");
    const modal = document.getElementById("propModal");

    if (!grid || !modal) {
        return;
    }

    const properties = [
        {
            id: 1,
            title: "Magnolia Surabaya",
            city: "Surabaya",
            type: "Rumah",
            price: 1.2,
            beds: 4,
            baths: 3,
            area: 220,
            address: "Jl. Rungkut Asri Timur No. 6, Rungkut, Surabaya 60293",
            img: "images/b1.png",
            badge: "Terlaris",
            desc: "Rumah dua lantai dengan taman belakang yang lapang, carport untuk dua mobil, dan ventilasi silang di setiap ruangan. Berada di kawasan Rungkut yang tenang dengan akses mudah ke Jalan Raya Merr dan Universitas Airlangga."
        },
        {
            id: 2,
            title: "Pinang Residences",
            city: "Jakarta",
            type: "Apartemen",
            price: 2.4,
            beds: 3,
            baths: 2,
            area: 145,
            address: "Jl. Deplu Raya No.16, Bintaro, Pesanggrahan, Jakarta Selatan 12330",
            img: "images/b2.png",
            badge: "Favorit",
            desc: "Apartemen tiga kamar tidur dengan balkon menghadap taman kota. Dilengkapi kolam renang, gym, keamanan 24 jam, dan akses langsung ke Bintaro Jaya Xchange serta stasiun KRL terdekat."
        },
        {
            id: 3,
            title: "South Grove",
            city: "Jakarta",
            type: "Townhouse",
            price: 3.8,
            beds: 4,
            baths: 4,
            area: 280,
            address: "Jl. Lebak Bulus I No.1, Cilandak, Jakarta Selatan 12440",
            img: "images/b3.png",
            badge: "Favorit",
            desc: "Townhouse tiga lantai dengan rooftop dan taman privat di kawasan South Jakarta. Dirancang untuk keluarga besar yang menginginkan ruang kerja, ruang tamu lapang, dan akses cepat ke Jalan TB Simatupang."
        },
        {
            id: 4,
            title: "Taman Kencana Residence",
            city: "Bandung",
            type: "Rumah",
            price: 1.6,
            beds: 3,
            baths: 2,
            area: 180,
            address: "Jl. Taman Kencana No. 12, Sukajadi, Bandung 40162",
            img: "images/b1.png",
            badge: "Baru",
            desc: "Hunian bernuansa hijau di tengah Kota Bandung dengan pencahayaan alami melimpah. Dekat dengan sekolah, rumah sakit, dan pusat kuliner, cocok untuk keluarga muda yang menyukai gaya hidup sehat."
        },
        {
            id: 5,
            title: "Citra Harmoni",
            city: "Tangerang",
            type: "Rumah",
            price: 0.95,
            beds: 3,
            baths: 2,
            area: 150,
            address: "Jl. Raya Serpong KM.8, Pakulonan, Tangerang Selatan 15325",
            img: "images/b2.png",
            badge: "",
            desc: "Rumah satu lantai dengan konsep minimalis modern dan taman depan kecil. Berada dalam cluster berpagar dengan satu gerbang utama, dekat dengan akses tol Serpong dan kawasan komersial BSD."
        },
        {
            id: 6,
            title: "Grand Wisata Boulevard",
            city: "Jakarta",
            type: "Rumah",
            price: 4.5,
            beds: 5,
            baths: 4,
            area: 320,
            address: "Jl. Boulevard Barat No. 88, Kelapa Gading, Jakarta Utara 14240",
            img: "images/b3.png",
            badge: "Premium",
            desc: "Rumah besar dua lantai dengan kolam renang pribadi dan ruang keluarga terbuka. Terletak di kawasan Kelapa Gading yang matang dengan akses cepat ke mall, sekolah internasional, dan jalan tol."
        },
        {
            id: 7,
            title: "Serpong Garden View",
            city: "Tangerang",
            type: "Apartemen",
            price: 0.75,
            beds: 2,
            baths: 1,
            area: 96,
            address: "Jl. Raya Cisauk, Serpong Garden, Tangerang 15341",
            img: "images/b1.png",
            badge: "",
            desc: "Apartemen dua kamar dengan pemandangan hijau dan fasilitas lengkap. Pilihan tepat untuk pasangan muda atau investor yang mencari unit siap sewa dekat stasiun Cisauk dan kawasan BSD."
        },
        {
            id: 8,
            title: "Pakuwon City Lagoon",
            city: "Surabaya",
            type: "Townhouse",
            price: 2.1,
            beds: 3,
            baths: 3,
            area: 190,
            address: "Jl. Kejawan Putih Tambak, Pakuwon City, Surabaya 60112",
            img: "images/b2.png",
            badge: "Baru",
            desc: "Townhouse modern di kawasan Pakuwon City dengan akses ke lagoon dan club house. Setiap unit memiliki dapur terbuka, kamar utama dengan walk-in closet, dan carport pribadi."
        },
        {
            id: 9,
            title: "Dago Hills Villa",
            city: "Bandung",
            type: "Villa",
            price: 5.2,
            beds: 5,
            baths: 5,
            area: 420,
            address: "Jl. Dago Golf No. 21, Coblong, Bandung 40135",
            img: "images/b3.png",
            badge: "Eksklusif",
            desc: "Villa keluarga dengan pemandangan perbukitan Dago dan udara sejuk. Memiliki lima kamar tidur, ruang bioskop, taman luas, serta area outdoor untuk berkumpul. Ideal sebagai hunian utama maupun rumah liburan."
        }
    ];

    const PAGE_SIZE = 6;
    const LOAD_SIZE = 3;

    const state = {
        q: "",
        city: "all",
        type: "all",
        price: "all",
        visible: PAGE_SIZE
    };

    const searchInput = document.getElementById("searchInput");
    const locationFilter = document.getElementById("locationFilter");
    const typeFilter = document.getElementById("typeFilter");
    const priceFilter = document.getElementById("priceFilter");
    const filterForm = document.getElementById("filterForm");
    const resetFilter = document.getElementById("resetFilter");
    const emptyReset = document.getElementById("emptyReset");
    const shownCount = document.getElementById("shownCount");
    const totalCount = document.getElementById("totalCount");
    const emptyState = document.getElementById("emptyState");
    const loadMoreBtn = document.getElementById("loadMoreBtn");
    const featuredDetailBtn = document.querySelector(".featuredDetailBtn");

    const modalImg = document.getElementById("modalImg");
    const modalTag = document.getElementById("modalTag");
    const modalTitle = document.getElementById("modalTitle");
    const modalAddr = document.getElementById("modalAddr");
    const modalPrice = document.getElementById("modalPrice");
    const modalBeds = document.getElementById("modalBeds");
    const modalBaths = document.getElementById("modalBaths");
    const modalArea = document.getElementById("modalArea");
    const modalCity = document.getElementById("modalCity");
    const modalDesc = document.getElementById("modalDesc");
    const modalContact = document.getElementById("modalContact");
    const modalWhatsapp = document.getElementById("modalWhatsapp");
    const modalClose = document.getElementById("modalClose");
    let lastFocused = null;

    const formatPrice = (value) => {
        if (value < 1) {
            return "Rp " + Math.round(value * 1000).toLocaleString("id-ID") + " Juta";
        }

        return "Rp " + value.toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " Miliar";
    };

    const cardTemplate = (property) => {
        const badgeClass =
            property.badge === "Premium" || property.badge === "Eksklusif"
                ? "propBadgeDark"
                : "propBadge";
        const badge = property.badge
            ? '<span class="' + badgeClass + '">' + property.badge + "</span>"
            : "";

        return (
            '<article class="propCard">' +
                '<div class="propImgWrap">' +
                    '<img src="' + property.img + '" alt="' + property.title + " di " + property.city + '" class="propImg" loading="lazy">' +
                    badge +
                    '<span class="propType">' + property.type + "</span>" +
                "</div>" +
                '<div class="propBody">' +
                    '<h3 class="propTitle">' + property.title + "</h3>" +
                    '<p class="propAddr"><i class="fa-solid fa-location-dot"></i><span>' + property.address + "</span></p>" +
                    '<p class="propPrice">' + formatPrice(property.price) + "</p>" +
                    '<div class="propMeta">' +
                        '<span class="propMetaItem"><i class="fa-solid fa-bed"></i>' + property.beds + " KT</span>" +
                        '<span class="propMetaItem"><i class="fa-solid fa-bath"></i>' + property.baths + " KM</span>" +
                        '<span class="propMetaItem"><i class="fa-solid fa-ruler-combined"></i>' + property.area + " m&sup2;</span>" +
                    "</div>" +
                    '<div class="propActions">' +
                        '<button type="button" class="propDetailBtn" data-detail="' + property.id + '">Lihat Detail <i class="fa-solid fa-arrow-right"></i></button>' +
                        '<a href="contact.html?property=' + encodeURIComponent(property.title) + '" class="propBookBtn">Hubungi</a>' +
                    "</div>" +
                "</div>" +
            "</article>"
        );
    };

    const matchesPrice = (price, range) => {
        if (range === "under1") {
            return price < 1;
        }
        if (range === "1to2") {
            return price >= 1 && price < 2;
        }
        if (range === "2to5") {
            return price >= 2 && price <= 5;
        }
        if (range === "above5") {
            return price > 5;
        }
        return true;
    };

    const getFiltered = () =>
        properties.filter((property) => {
            const haystack = (
                property.title +
                " " +
                property.city +
                " " +
                property.type +
                " " +
                property.address
            ).toLowerCase();

            const matchQuery = !state.q || haystack.includes(state.q);
            const matchCity = state.city === "all" || property.city === state.city;
            const matchType = state.type === "all" || property.type === state.type;
            const matchPrice = matchesPrice(property.price, state.price);

            return matchQuery && matchCity && matchType && matchPrice;
        });

    const syncStateFromControls = () => {
        state.q = searchInput ? searchInput.value.trim().toLowerCase() : "";
        state.city = locationFilter ? locationFilter.value : "all";
        state.type = typeFilter ? typeFilter.value : "all";
        state.price = priceFilter ? priceFilter.value : "all";
    };

    const render = () => {
        const filtered = getFiltered();
        const visibleItems = filtered.slice(0, state.visible);

        grid.innerHTML = visibleItems.map(cardTemplate).join("");

        if (shownCount) {
            shownCount.textContent = visibleItems.length;
        }
        if (totalCount) {
            totalCount.textContent = filtered.length;
        }

        if (emptyState) {
            emptyState.classList.toggle("isVisible", filtered.length === 0);
        }

        if (loadMoreBtn) {
            const remaining = filtered.length - visibleItems.length;

            if (remaining > 0) {
                loadMoreBtn.classList.remove("isHidden");
                loadMoreBtn.innerHTML =
                    'Muat Lebih Banyak (' + remaining + ') <i class="fa-solid fa-chevron-down"></i>';
            } else {
                loadMoreBtn.classList.add("isHidden");
            }
        }
    };

    const resetAll = () => {
        if (searchInput) {
            searchInput.value = "";
        }
        if (locationFilter) {
            locationFilter.value = "all";
        }
        if (typeFilter) {
            typeFilter.value = "all";
        }
        if (priceFilter) {
            priceFilter.value = "all";
        }
        state.q = "";
        state.city = "all";
        state.type = "all";
        state.price = "all";
        state.visible = PAGE_SIZE;
        render();
    };

    const openModal = (id) => {
        const property = properties.find((item) => item.id === Number(id));

        if (!property) {
            return;
        }

        lastFocused = document.activeElement;

        modalImg.src = property.img;
        modalImg.alt = property.title + " di " + property.city;
        modalTag.textContent = property.type + " \u00B7 " + property.city;
        modalTitle.textContent = property.title;
        modalAddr.textContent = property.address;
        modalPrice.textContent = formatPrice(property.price);
        modalBeds.textContent = property.beds;
        modalBaths.textContent = property.baths;
        modalArea.textContent = property.area;
        modalCity.textContent = property.city;
        modalDesc.textContent = property.desc;
        modalContact.href = "contact.html?property=" + encodeURIComponent(property.title);
        modalWhatsapp.href =
            "https://wa.me/6281232936733?text=" +
            encodeURIComponent(
                "Halo Omah, saya tertarik dengan " +
                    property.title +
                    " (" +
                    property.city +
                    "). Bisa minta informasi lebih lanjut?"
            );

        modal.classList.add("propModalOpen");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        if (modalClose) {
            modalClose.focus();
        }
    };

    const closeModal = () => {
        modal.classList.remove("propModalOpen");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";

        if (lastFocused && typeof lastFocused.focus === "function") {
            lastFocused.focus();
        }
    };

    grid.addEventListener("click", (event) => {
        const trigger = event.target.closest("[data-detail]");

        if (trigger) {
            openModal(trigger.getAttribute("data-detail"));
        }
    });

    if (featuredDetailBtn) {
        featuredDetailBtn.addEventListener("click", () => {
            openModal(featuredDetailBtn.getAttribute("data-id"));
        });
    }

    if (modalClose) {
        modalClose.addEventListener("click", closeModal);
    }

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("propModalOpen")) {
            closeModal();
        }
    });

    if (filterForm) {
        filterForm.addEventListener("submit", (event) => {
            event.preventDefault();
            syncStateFromControls();
            state.visible = PAGE_SIZE;
            render();
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            syncStateFromControls();
            state.visible = PAGE_SIZE;
            render();
        });
    }

    [locationFilter, typeFilter, priceFilter].forEach((control) => {
        if (control) {
            control.addEventListener("change", () => {
                syncStateFromControls();
                state.visible = PAGE_SIZE;
                render();
            });
        }
    });

    if (resetFilter) {
        resetFilter.addEventListener("click", resetAll);
    }

    if (emptyReset) {
        emptyReset.addEventListener("click", resetAll);
    }

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener("click", () => {
            state.visible += LOAD_SIZE;
            render();
        });
    }

    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get("q");

    if (initialQuery && searchInput) {
        searchInput.value = initialQuery;
        state.q = initialQuery.trim().toLowerCase();
    }

    render();
})();
