(function () {
  const config = window.SITE_CONFIG || {};

  const values = {
    operatorName: config.operatorName || "ИП [Фамилия Имя Отчество]",
    operatorDetails: config.operatorDetails || "",
    email: config.email || "your@email.ru",
    updated: config.updated || "",
  };

  document.querySelectorAll("[data-site]").forEach(function (element) {
    const key = element.getAttribute("data-site");
    if (Object.prototype.hasOwnProperty.call(values, key)) {
      element.textContent = values[key];
    }
  });

  document.querySelectorAll("[data-site-email]").forEach(function (element) {
    element.textContent = values.email;
    element.setAttribute("href", "mailto:" + values.email);
  });

  const hasStoreUrl = typeof config.ruStoreUrl === "string" && config.ruStoreUrl.trim() !== "";

  document.querySelectorAll("[data-store-link]").forEach(function (element) {
    if (hasStoreUrl) {
      element.setAttribute("href", config.ruStoreUrl.trim());
      element.hidden = false;
    } else {
      element.hidden = true;
    }
  });

  document.querySelectorAll("[data-store-soon]").forEach(function (element) {
    element.hidden = hasStoreUrl;
  });

  document.querySelectorAll("[data-operator-details]").forEach(function (element) {
    if (!values.operatorDetails) element.hidden = true;
  });
})();
