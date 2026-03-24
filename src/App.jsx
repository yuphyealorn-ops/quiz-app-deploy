import { useMemo, useState } from "react";
import Question from "./components/Question";
import qBank from "./components/QuestionBank";
import Score from "./components/Score";
import Navbar from "./components/Navbar";
import HomeView from "./components/HomeView";
import EditOptions from "./components/EditOptions";
import "./App.css";

const createBlankQuestion = () => ({
  id: null,
  question: "",
  options: ["", "", "", ""],
  answer: "",
});

function App() {
  const [questions, setQuestions] = useState(qBank);
  const [view, setView] = useState("home");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [quizEnd, setQuizEnd] = useState(false);
  const [draftQuestion, setDraftQuestion] = useState(createBlankQuestion());
  const [isEditorFormOpen, setIsEditorFormOpen] = useState(false);

  const totalQuestions = questions.length;

  const nextQuestionId = useMemo(() => {
    if (questions.length === 0) {
      return 1;
    }

    return Math.max(...questions.map((question) => question.id)) + 1;
  }, [questions]);

  const startQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setQuizEnd(false);
    setView("quiz");
  };

  const openEditorForNewQuestion = () => {
    setDraftQuestion(createBlankQuestion());
    setIsEditorFormOpen(false);
    setView("editor");
  };

  const goHome = () => {
    setView("home");
  };

  const handleOptionSelect = (selectedOption) => {
    const activeQuestion = questions[currentQuestion];

    if (selectedOption === activeQuestion.answer) {
      setScore((prevScore) => prevScore + 1);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion((prevQuestion) => prevQuestion + 1);
      return;
    }

    setQuizEnd(true);
  };

  const handleQuestionFieldChange = (value) => {
    setDraftQuestion((prevQuestion) => ({
      ...prevQuestion,
      question: value,
    }));
  };

  const handleOptionFieldChange = (index, value) => {
    setDraftQuestion((prevQuestion) => {
      const nextOptions = [...prevQuestion.options];
      nextOptions[index] = value;

      return {
        ...prevQuestion,
        options: nextOptions,
        answer:
          prevQuestion.answer === prevQuestion.options[index]
            ? value
            : prevQuestion.answer,
      };
    });
  };

  const handleAnswerChange = (value) => {
    setDraftQuestion((prevQuestion) => ({
      ...prevQuestion,
      answer: value,
    }));
  };

  const handleEditQuestion = (question) => {
    setDraftQuestion({
      ...question,
      options: [...question.options],
    });
    setIsEditorFormOpen(true);
    setView("editor");
  };

  const handleSaveQuestion = () => {
    const normalizedQuestion = draftQuestion.question.trim();
    const normalizedOptions = draftQuestion.options.map((option) => option.trim());
    const hasEmptyField =
      !normalizedQuestion ||
      normalizedOptions.some((option) => !option) ||
      !draftQuestion.answer.trim();

    if (hasEmptyField) {
      return;
    }

    const questionToSave = {
      id: draftQuestion.id ?? nextQuestionId,
      question: normalizedQuestion,
      options: normalizedOptions,
      answer: draftQuestion.answer.trim(),
    };

    setQuestions((prevQuestions) => {
      const existingQuestionIndex = prevQuestions.findIndex(
        (question) => question.id === questionToSave.id,
      );

      if (existingQuestionIndex === -1) {
        return [...prevQuestions, questionToSave];
      }

      return prevQuestions.map((question) =>
        question.id === questionToSave.id ? questionToSave : question,
      );
    });

    setDraftQuestion(createBlankQuestion());
    setIsEditorFormOpen(false);
    setView("editor");
  };

  const handleAddNewQuestion = () => {
    setDraftQuestion(createBlankQuestion());
    setIsEditorFormOpen(true);
  };

  const handleCloseEditorForm = () => {
    setDraftQuestion(createBlankQuestion());
    setIsEditorFormOpen(false);
  };

  return (
    <div className="app-shell">
      <Navbar
        onPlayQuiz={startQuiz}
        onEditQuestions={openEditorForNewQuestion}
        onGoHome={goHome}
        currentView={view}
      />

      <main className="app-content">
        {view === "home" && <HomeView onPlayQuiz={startQuiz} totalQuestions={totalQuestions} />}

        {view === "quiz" && totalQuestions > 0 && !quizEnd && (
          <Question
            question={questions[currentQuestion]}
            questionNumber={currentQuestion + 1}
            totalQuestions={totalQuestions}
            onOptionSelect={handleOptionSelect}
          />
        )}

        {view === "quiz" && quizEnd && (
          <Score score={score} totalQuestions={totalQuestions} onRestart={startQuiz} />
        )}

        {view === "editor" && (
          <EditOptions
            draftQuestion={draftQuestion}
            questions={questions}
            isEditorFormOpen={isEditorFormOpen}
            onQuestionChange={handleQuestionFieldChange}
            onOptionChange={handleOptionFieldChange}
            onAnswerChange={handleAnswerChange}
            onSaveQuestion={handleSaveQuestion}
            onEditQuestion={handleEditQuestion}
            onAddNewQuestion={handleAddNewQuestion}
            onCloseForm={handleCloseEditorForm}
          />
        )}
      </main>
    </div>
  );
}

export default App;
