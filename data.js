window.APP_CONFIG = {
  intro:
    "Benvenuto nella tua caccia ai regali. Premi avanti, risolvi gli indovinelli e sblocca le sorprese.",
  caseSensitive: false,
  riddlesPerGift: 3,
  steps: [
    {
      question: "Sono sempre davanti a te ma non mi puoi vedere. Chi sono?",
      answers: ["futuro", "il futuro"]
    },
    {
      question: "Ha le chiavi ma non apre nessuna porta. Cos'e?",
      answers: ["pianoforte", "il pianoforte"]
    },
    {
      question: "Piu ne togli, piu diventa grande. Cos'e?",
      answers: ["buco", "il buco"],
      gift: {
        title: "Regalo 1",
        description: "Hai sbloccato il primo regalo.",
        type: "image",
        src: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=900&q=80",
        alt: "Pacco regalo"
      }
    },
    {
      question: "Che cosa sale ma non scende mai?",
      answers: ["eta", "l'eta", "età", "l'età"]
    },
    {
      question: "Piange senza occhi. Che cos'e?",
      answers: ["nuvola", "la nuvola"]
    },
    {
      question: "Quando e giovane e alto, quando e vecchio e basso. Cos'e?",
      answers: ["candela", "la candela"],
      gift: {
        title: "Regalo 2",
        description: "Seconda sorpresa: PDF con dettaglio del regalo.",
        type: "pdf",
        src: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        buttonLabel: "Apri PDF regalo"
      }
    }
  ]
};
