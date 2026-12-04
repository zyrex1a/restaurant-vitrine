$(function () {
  let activeFilter = "all";
  let searchTerm = "";

  // Normalise le texte : minuscules + sans accents
  const normalize = (str) =>
    str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const applyFilters = () => {
    let totalVisible = 0;

    $(".menu-col").each(function () {
      const $col = $(this);
      const categoryMatch =
        activeFilter === "all" || $col.data("category") === activeFilter;
      let visibleInCol = 0;

      $col.find(".menu-item").each(function () {
        const $item = $(this);
        const textMatch = normalize($item.text()).includes(searchTerm);
        const show = categoryMatch && textMatch;
        $item.toggle(show);
        if (show) visibleInCol++;
      });

      $col.toggle(visibleInCol > 0);
      totalVisible += visibleInCol;
    });

    $("#menu-empty").toggleClass("d-none", totalVisible > 0);
  };

  $(".filter-btn").on("click", function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");
    activeFilter = $(this).data("filter");
    applyFilters();
  });

  $("#menu-search").on("input", function () {
    searchTerm = normalize($(this).val().trim());
    applyFilters();
  });
});
// ===== Galerie : lightbox =====
$(function () {
  const lightbox = new bootstrap.Modal(document.getElementById("lightbox"));

  $(".gallery-img").on("click", function () {
    $("#lightbox-img").attr({
      src: $(this).attr("src"),
      alt: $(this).attr("alt"),
    });
    lightbox.show();
  });
});
// ===== Réservation : validation du formulaire =====
$(function () {
  const $form = $("#reservation-form");
  const today = new Date().toISOString().split("T")[0];
  $("#res-date").attr("min", today);

  const rules = {
    "res-name": (v) => v.trim().length >= 3,
    "res-email": (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    "res-date": (v) => v !== "" && v >= today,
    "res-guests": (v) => Number(v) >= 1 && Number(v) <= 12,
  };

  const validateField = (el) => {
    const ok = rules[el.id](el.value);
    $(el).toggleClass("is-invalid", !ok).toggleClass("is-valid", ok);
    return ok;
  };

  $form.find("input").on("blur", function () {
    validateField(this);
  });

  $form.find("input").on("input", function () {
    if ($(this).hasClass("is-invalid")) validateField(this);
  });

  $form.on("submit", function (e) {
    e.preventDefault();
    let valid = true;

    $form.find("input").each(function () {
      if (!validateField(this)) valid = false;
    });

    if (!valid) {
      $("#res-success").addClass("d-none");
      return;
    }

    $("#res-success").removeClass("d-none");
    this.reset();
    $form.find(".is-valid").removeClass("is-valid");
  });
});
// ===== Navbar : fermer le menu mobile après un clic =====
$(function () {
  $(".navbar-nav .nav-link").on("click", function () {
    const nav = document.getElementById("nav");
    if (nav.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(nav).hide();
    }
  });
});