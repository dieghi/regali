(function initGiftHunt() {
  const CONTENT_PATHS = {
    riddles: "./contenuti/indovinelli.txt",
    gifts: "./contenuti/regali.txt"
  };

  const config = {
    caseSensitive: false,
    riddlesPerGift: 3
  };

  const screens = {
    description: document.getElementById("description-screen"),
    riddle: document.getElementById("riddle-screen"),
    gift: document.getElementById("gift-screen"),
    end: document.getElementById("end-screen")
  };

  const startBtn = document.getElementById("start-btn");
  const progressLabel = document.getElementById("progress-label");
  const giftProgress = document.getElementById("gift-progress");
  const riddleQuestion = document.getElementById("riddle-question");
  const riddleForm = document.getElementById("riddle-form");
  const riddleAnswer = document.getElementById("riddle-answer");
  const errorMsg = document.getElementById("error-msg");
  const giftTitle = document.getElementById("gift-title");
  const giftDescription = document.getElementById("gift-description");
  const giftMedia = document.getElementById("gift-media");
  const continueBtn = document.getElementById("continue-btn");
  const endGiftsGallery = document.getElementById("end-gifts-gallery");

  const state = {
    currentStep: 0,
    steps: [],
    gifts: {}
  };

  startBtn.disabled = true;

  function normalize(text) {
    return text
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ");
  }

  function showScreen(name) {
    Object.entries(screens).forEach(([key, section]) => {
      section.classList.toggle("hidden", key !== name);
    });
  }

  async function loadText(path) {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`Impossibile leggere il file: ${path}`);
    }
    return response.text();
  }

  function parseRiddles(text) {
    return text
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"))
      .map((line, index) => {
        const parts = line.split("|");
        if (parts.length < 2) {
          throw new Error(`Riga non valida in indovinelli.txt (riga ${index + 1})`);
        }

        const question = parts[0].trim();
        const answers = parts[1]
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);

        if (!question || answers.length === 0) {
          throw new Error(`Riga incompleta in indovinelli.txt (riga ${index + 1})`);
        }

        return { question, answers };
      });
  }

  function parseGifts(text) {
    const gifts = {};

    text
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"))
      .forEach((line, index) => {
        const parts = line.split("|").map((item) => item.trim());
        if (parts.length < 4) {
          throw new Error(`Riga non valida in regali.txt (riga ${index + 1})`);
        }

        const number = Number(parts[0]);
        const type = parts[1];
        const src = parts[2];
        const title = parts[3];
        const description = parts[4] || "";
        const alt = parts[5] || title;

        if (!Number.isInteger(number) || number <= 0) {
          throw new Error(`Numero regalo non valido in regali.txt (riga ${index + 1})`);
        }

        gifts[number] = { type, src, title, description, alt };
      });

    return gifts;
  }

  function matchesAnswer(input, answers) {
    if (!config.caseSensitive) {
      const value = normalize(input);
      return answers.some((answer) => normalize(answer) === value);
    }

    return answers.includes(input.trim());
  }

  function renderRiddle() {
    const step = state.steps[state.currentStep];
    if (!step) {
      renderEndGifts();
      showScreen("end");
      return;
    }

    const giftsUnlocked = Math.floor(state.currentStep / config.riddlesPerGift);
    progressLabel.textContent = `Indovinello ${state.currentStep + 1} di ${state.steps.length}`;
    giftProgress.textContent = `Regali sbloccati: ${giftsUnlocked}`;
    riddleQuestion.textContent = step.question;
    riddleAnswer.value = "";
    errorMsg.textContent = "";
    showScreen("riddle");
    riddleAnswer.focus();
  }

  function renderGift() {
    const giftNumber = Math.floor(state.currentStep / config.riddlesPerGift);
    const asset = state.gifts[giftNumber];

    giftTitle.textContent = asset?.title || `Regalo ${giftNumber} sbloccato`;
    giftDescription.textContent =
      asset?.description || "Ottimo lavoro. Continua per il prossimo indovinello.";
    giftMedia.innerHTML = "";

    if (asset && asset.type === "image") {
      const img = document.createElement("img");
      img.src = asset.src;
      img.alt = asset.alt || asset.title || `Regalo ${giftNumber}`;
      img.className = "gift-image";
      img.onerror = () => {
        giftDescription.textContent =
          `Immagine non trovata: ${asset.src}. Inserisci il file nella cartella contenuti/regali.`;
      };
      giftMedia.appendChild(img);
    }

    showScreen("gift");
  }

  function renderEndGifts() {
    endGiftsGallery.innerHTML = "";

    Object.keys(state.gifts)
      .map((key) => Number(key))
      .sort((a, b) => a - b)
      .forEach((giftNumber) => {
        const asset = state.gifts[giftNumber];
        if (!asset || asset.type !== "image") {
          return;
        }

        const figure = document.createElement("figure");
        figure.className = "end-gift-card";

        const img = document.createElement("img");
        img.src = asset.src;
        img.alt = asset.alt || asset.title || `Regalo ${giftNumber}`;
        img.className = "gift-image";

        const caption = document.createElement("figcaption");
        caption.textContent = asset.title || `Regalo ${giftNumber}`;

        figure.appendChild(img);
        figure.appendChild(caption);
        endGiftsGallery.appendChild(figure);
      });
  }

  startBtn.addEventListener("click", () => {
    if (state.steps.length === 0) {
      return;
    }
    renderRiddle();
  });

  riddleForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const step = state.steps[state.currentStep];
    const input = riddleAnswer.value;

    if (!matchesAnswer(input, step.answers)) {
      errorMsg.textContent = "Risposta non corretta, riprova.";
      return;
    }

    state.currentStep += 1;

    if (state.currentStep % config.riddlesPerGift === 0) {
      renderGift();
      return;
    }

    renderRiddle();
  });

  continueBtn.addEventListener("click", () => {
    renderRiddle();
  });

  async function bootstrap() {
    try {
      const [riddlesRaw, giftsRaw] = await Promise.all([
        loadText(CONTENT_PATHS.riddles),
        loadText(CONTENT_PATHS.gifts)
      ]);

      const parsedSteps = parseRiddles(riddlesRaw);
      if (parsedSteps.length === 0) {
        throw new Error("Nessun indovinello trovato in indovinelli.txt");
      }

      state.steps = parsedSteps;
      state.gifts = parseGifts(giftsRaw);
      startBtn.disabled = false;
      showScreen("description");
    } catch (error) {
      const descriptionScreen = document.getElementById("description-screen");
      const errorText = document.createElement("p");
      errorText.textContent =
        "Errore di caricamento contenuti. Avvia il progetto con un server locale e controlla i file in /contenuti.";
      descriptionScreen.appendChild(errorText);
      startBtn.disabled = true;
      console.error(error);
    }
  }

  bootstrap();
})();
