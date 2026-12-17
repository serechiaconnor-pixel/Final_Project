/* Shared interactions: persistent color theme, responsive navigation, game filters, and demo signup. */
(function () {
  const root = document.documentElement;
  const themeButton = document.querySelector(".theme-toggle");
  const savedTheme = localStorage.getItem("firefly-theme");
  const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  function setTheme(theme) {
    root.dataset.theme = theme;
    if (themeButton) {
      const dark = theme === "dark";
      themeButton.setAttribute("aria-pressed", String(dark));
      themeButton.querySelector(".theme-label").textContent = dark ? "Light" : "Dark";
    }
  }

  setTheme(savedTheme || preferredTheme);
  themeButton?.addEventListener("click", function () {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("firefly-theme", nextTheme);
  });

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".site-nav");
  menuButton?.addEventListener("click", function () {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    navigation?.classList.toggle("open", !open);
    menuButton.querySelector(".sr-only").textContent = open ? "Open navigation" : "Close navigation";
  });

  const filterButtons = document.querySelectorAll(".filter-button");
  const menuCards = document.querySelectorAll(".menu-card");
  const filterStatus = document.querySelector("#filter-status");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.dataset.filter;
      let visibleCount = 0;
      filterButtons.forEach(function (item) {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      menuCards.forEach(function (card) {
        const categories = card.dataset.categories?.split(" ") || [];
        const visible = filter === "all" || categories.includes(filter);
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      });
      if (filterStatus) {
        filterStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "dish" : "dishes"}`;
      }
    });
  });

  const signupForm = document.querySelector("#signup-form");
  signupForm?.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = new FormData(signupForm).get("name");
    const message = document.querySelector("#form-message");
    if (message) message.textContent = `Thanks, ${name}! You are on the fictional Firefly route list.`;
    signupForm.reset();
  });
})();
