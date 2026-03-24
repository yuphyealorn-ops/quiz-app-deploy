import logo from "../img/logo.png";

function Navbar({ onPlayQuiz, onEditQuestions, onGoHome, currentView }) {
  return (
    <header className="topbar">
      <button type="button" className="brand brand-button" onClick={onGoHome}>
        <img src={logo} alt="Quiz App logo" className="brand-logo" />
        <span className="brand-title">Quiz App</span>
      </button>

      <nav className="topbar-actions">
        <button
          type="button"
          className={`nav-button ${currentView === "editor" ? "nav-button-primary" : "nav-button-secondary"}`}
          onClick={onEditQuestions}
        >
          Edit Quiz
        </button>
        <button
          type="button"
          className={`nav-button ${currentView === "quiz" ? "nav-button-primary" : "nav-button-secondary"}`}
          onClick={onPlayQuiz}
        >
          Play Quiz
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
