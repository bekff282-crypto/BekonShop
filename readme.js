// Загружает README.md и показывает его содержимое на главной странице.
(async function () {
  const target = document.getElementById("readmeContent");
  if (!target) return;
  try {
    const response = await fetch("README.md");
    if (!response.ok) throw new Error("HTTP " + response.status);
    target.textContent = await response.text();
  } catch (error) {
    target.textContent = "Не удалось загрузить README.md. Проверь, что README.md лежит рядом с index.html и сайт открыт через веб-сервер (например, Netlify), а не двойным щелчком через file://.";
  }
})();
