import { useState } from "react";
import frenchFlag from "../assets/fr-flag.png";
import japaneseFlag from "../assets/jpn-flag.png";
import parrotImage from "../assets/parrot.png";
import spanishFlag from "../assets/sp-flag.png";
import germanFlag from "../assets/ge-flag.svg";

const languages = [
  { id: "German", flag: germanFlag },
  { id: "French", flag: frenchFlag },
  { id: "Spanish", flag: spanishFlag },
  { id: "Japanese", flag: japaneseFlag },
];

export default function App() {
  const [text, setText] = useState("How are you?");
  const [language, setLanguage] = useState("German");
  const [chatHistory, setChatHistory] = useState([]);
  const [contextHistory, setContextHistory] = useState([]);
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const message = text.trim();
    if (!message || isTranslating) return;

    setError("");
    setIsTranslating(true);
    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          targetLanguage: language,
          contextHistory,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Translation failed. Please try again.");
      }
      if (typeof result.translation !== "string" || !result.translation.trim()) {
        throw new Error("The translation service returned an empty response.");
      }

      const translation = result.translation.trim();
      setChatHistory((history) => [...history, { message, translation, language }]);
      setContextHistory((history) => [
        ...history,
        { role: "user", content: message },
        { role: "assistant", content: translation },
      ].slice(-8));
      setText("");
    } catch (requestError) {
      setError(requestError.message || "Unable to reach the translation service.");
    } finally {
      setIsTranslating(false);
    }
  }

  function handleStartOver() {
    setText("How are you?");
    setLanguage("German");
    setChatHistory([]);
    setContextHistory([]);
    setError("");
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="header-brand">
          <img className="parrot" src={parrotImage} alt="" />
          <div className="brand">
            <h1>PollyGlot</h1>
            <p>Perfect Translation Every Time</p>
          </div>
        </div>
        <div className="desktop-hero-copy">
          <h2 className="section-title">Say it in another language.</h2>
          <p>Good words travel everywhere.</p>
        </div>
      </header>

      <section className="translator-panel" aria-label="PollyGlot translator">
        <div className="desktop-panel-heading">
          <p>TRANSLATION STUDIO</p>
          <h2 className="section-title">What would you like to say?</h2>
        </div>
        {chatHistory.length > 0 && (
          <div className="translation-history" aria-live="polite">
            {chatHistory.map((entry, index) => (
              <article className="translation-result" key={`${index}-${entry.language}`}>
                <h2 className="section-title">Original text 👇</h2>
                <div className="message-box result-copy">{entry.message}</div>
                <h2 className="section-title result-heading">Your translation 👇</h2>
                <div
                  className="message-box result-copy"
                  lang={
                    entry.language === "German"
                      ? "de"
                      : entry.language === "Japanese"
                        ? "ja"
                        : entry.language === "French"
                          ? "fr"
                          : "es"
                  }
                >
                  {entry.translation}
                </div>
              </article>
            ))}
            <button className="primary-button" type="button" onClick={handleStartOver}>
              Start Over
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="source-field">
            <label className="section-title" htmlFor="source-text">
              <span className="mobile-prompt">Text to translate 👇</span>
              <span className="desktop-prompt">
                Your message <span>English</span>
              </span>
            </label>
            <textarea
              id="source-text"
              className="message-box"
              value={text}
              onChange={(event) => setText(event.target.value)}
              aria-label="Text to translate"
              maxLength={2000}
            />
          </div>

          <fieldset className="language-picker">
            <legend className="section-title">
              <span className="mobile-prompt">Select language 👇</span>
              <span className="desktop-prompt">Translate to</span>
            </legend>
            <div className="language-options">
              {languages.map((option) => (
                <label className="language-option" key={option.id}>
                  <input
                    type="radio"
                    name="language"
                    value={option.id}
                    checked={language === option.id}
                    onChange={() => setLanguage(option.id)}
                  />
                  <span>{option.id}</span>
                  <img src={option.flag} alt="" />
                </label>
              ))}
            </div>
          </fieldset>

          {error && <p className="translation-error" role="alert">{error}</p>}
          <button className="primary-button" type="submit" disabled={!text.trim() || isTranslating}>
            {isTranslating ? "Translating..." : "Translate"}
          </button>
        </form>
      </section>
    </main>
  );
}
