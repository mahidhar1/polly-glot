import { useEffect, useRef, useState } from "react";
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
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("German");
  const [chatMessages, setChatMessages] = useState([]);
  const [contextHistory, setContextHistory] = useState([]);
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [chatMessages, isTranslating]);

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
      setChatMessages((history) => [
        ...history,
        { role: "user", content: message },
        { role: "assistant", content: translation },
      ]);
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

  function handleComposerKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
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
        <form onSubmit={handleSubmit}>
          <div className="chat-window" aria-live="polite" aria-label="Conversation">
            <div className="chat-bubble assistant-bubble chat-intro">
              Select the language you want me to translate into, type your text and hit send!
            </div>
            {chatMessages.map((chatMessage, index) => (
              <div
                className={`chat-bubble ${chatMessage.role === "user" ? "user-bubble" : "assistant-bubble"}`}
                key={`${chatMessage.role}-${index}`}
              >
                {chatMessage.content}
              </div>
            ))}
            {isTranslating && (
              <div className="chat-bubble assistant-bubble" role="status">
                Translating...
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="message-composer">
            <textarea
              id="source-text"
              className="composer-input"
              value={text}
              onChange={(event) => setText(event.target.value)}
              onKeyDown={handleComposerKeyDown}
              aria-label="Message to translate"
              placeholder="Type your text..."
              maxLength={2000}
              rows={1}
            />
            <button
              className="send-button"
              type="submit"
              disabled={!text.trim() || isTranslating}
              aria-label={isTranslating ? "Translating" : "Send message"}
              title="Send message"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20.5 22 12 3 3.5v6.6l13.6 1.9L3 13.9v6.6Z" />
              </svg>
            </button>
          </div>

          <fieldset className="language-picker">
            <legend className="section-title">Translate to</legend>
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
                  <span className="language-name">{option.id}</span>
                  <img src={option.flag} alt="" />
                </label>
              ))}
            </div>
          </fieldset>

          {error && <p className="translation-error" role="alert">{error}</p>}
        </form>
      </section>
    </main>
  );
}
