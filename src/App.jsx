import { useState } from "react";
import frenchFlag from "../assets/fr-flag.png";
import japaneseFlag from "../assets/jpn-flag.png";
import parrotImage from "../assets/parrot.png";
import spanishFlag from "../assets/sp-flag.png";

const languages = [
  { id: "French", flag: frenchFlag },
  { id: "Spanish", flag: spanishFlag },
  { id: "Japanese", flag: japaneseFlag },
];

export default function App() {
  const [text, setText] = useState("How are you?");
  const [language, setLanguage] = useState("French");
  const [showResult, setShowResult] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    if (text.trim()) setShowResult(true);
  }

  function handleStartOver() {
    setText("How are you?");
    setLanguage("French");
    setShowResult(false);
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
        {!showResult ? (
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

            <button className="primary-button" type="submit" disabled={!text.trim()}>
              Translate
            </button>
          </form>
        ) : (
          <div className="translation-result">
            <h2 className="section-title">Original text 👇</h2>
            <div className="message-box result-copy">{text}</div>

            <h2 className="section-title result-heading">Your translation 👇</h2>
            <div className="message-box result-copy" lang={language === "Japanese" ? "ja" : language === "French" ? "fr" : "es"}>
              {language === "French" ? "Comment allez-vous?" : language === "Spanish" ? "¿Cómo estás?" : "お元気ですか？"}
            </div>

            <button className="primary-button" type="button" onClick={handleStartOver}>
              Start Over
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
