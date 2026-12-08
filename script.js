const translations = {
  en: {
    "quizPrompt":"Pick your answer!",
    "correct":"🎉 Correct! Banana is a fruit. Great job!",
    "wrong":"😊 Good try! Banana is the fruit. Try again!"
  },
  kn: {
    "quizPrompt":"ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಆಯ್ಕೆಮಾಡಿ!",
    "correct":"🎉 ಸರಿಯಾಗಿದೆ! ಬಾಳೆಹಣ್ಣು ಒಂದು ಹಣ್ಣು. ಬಹಳ ಚೆನ್ನಾಗಿದೆ!",
    "wrong":"😊 ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ! ಬಾಳೆಹಣ್ಣು ಹಣ್ಣು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ!"
  }
};

const languageSelect = document.getElementById("language");
function setLanguage(lang) {
  document.documentElement.lang = lang === "kn" ? "kn" : "en";
  document.querySelectorAll("[data-en]").forEach(el => {
    const value = el.dataset[lang];
    if (value) el.innerHTML = value;
  });
  document.getElementById("quiz-result").textContent = translations[lang].quizPrompt;
}
languageSelect.addEventListener("change", e => setLanguage(e.target.value));

function answerQuiz(isCorrect) {
  const lang = languageSelect.value;
  document.getElementById("quiz-result").textContent =
    isCorrect ? translations[lang].correct : translations[lang].wrong;
}
setLanguage("en");
