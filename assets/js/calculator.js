/* СтройЛес — cubature calculator */
(function () {
  function initCalculator(root) {
    if (!root) return;
    const lengthInput = root.querySelector('[data-calc="length"]');
    const thicknessInput = root.querySelector('[data-calc="thickness"]');
    const widthInput = root.querySelector('[data-calc="width"]');
    const qtyInput = root.querySelector('[data-calc="qty"]');
    const resultEl = root.querySelector('[data-calc="result"]');
    const priceBtn = root.querySelector('[data-calc="price-btn"]');

    function compute() {
      const length = parseFloat(lengthInput.value) || 0;
      const thickness = parseFloat(thicknessInput.value) || 0;
      const width = parseFloat(widthInput.value) || 0;
      const qty = parseFloat(qtyInput.value) || 0;
      const volume = (length / 1000) * (thickness / 1000) * (width / 1000) * qty;
      const rounded = volume > 0 ? volume.toFixed(3) : '0.000';
      resultEl.textContent = `${rounded} м³`;
      return rounded;
    }

    [lengthInput, thicknessInput, widthInput, qtyInput].forEach((input) => {
      if (input) input.addEventListener('input', compute);
    });

    if (priceBtn) {
      priceBtn.addEventListener('click', () => {
        const volume = compute();
        const lang = window.StroylesI18n.currentLang();
        const msg = lang === 'kk'
          ? `Сәлеметсіз бе! Есептеу нәтижесі: ${volume} м³. Осы көлемге баға білгім келеді.`
          : `Здравствуйте! По расчёту получилось ${volume} м³. Хочу узнать стоимость на этот объём.`;
        window.open(window.StroylesWA.waLink(msg), '_blank', 'noopener');
      });
    }

    compute();
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-calculator]').forEach(initCalculator);
  });
})();
