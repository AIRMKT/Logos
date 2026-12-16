
(async function () {
  const elements = document.querySelectorAll(".brand-boiler");

  if (!elements.length) return;

  try {
    const response = await fetch(
      "https://raw.githubusercontent.com/AIRMKT/Logos/main/content/boiler.json"
    );

    if (!response.ok) {
      throw new Error("Não foi possível carregar o boiler");
    }

    const boiler = await response.json();

    elements.forEach(element => {
      const language = element.dataset.lang;
      const newText = boiler[language];

      if (newText) {
        element.textContent = newText;
      }
    });

  } catch (error) {
    console.error("Erro ao carregar o boiler:", error);
  }
})();
