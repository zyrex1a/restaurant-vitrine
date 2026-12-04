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