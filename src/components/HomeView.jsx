function HomeView({ onPlayQuiz, totalQuestions }) {
  return (
    <section className="hero-card">
      <p className="eyebrow">big quiz</p>
      <h1 className="hero-title">Test your knowledge.</h1>
      <p className="hero-copy">
        Start the quiz when you are ready. Total questions: {totalQuestions}.
      </p>
      <button type="button" className="hero-button" onClick={onPlayQuiz}>
        Play Quiz
      </button>
    </section>
  );
}

export default HomeView;
