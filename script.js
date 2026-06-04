// 原生 JavaScript 分类筛选：点击按钮后，只显示对应板块的公式卡片。
const filterButtons = document.querySelectorAll(".filter-button");
const formulaCards = document.querySelectorAll(".formula-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetCategory = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    formulaCards.forEach((card) => {
      const shouldShow = targetCategory === "all" || card.dataset.category === targetCategory;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});
