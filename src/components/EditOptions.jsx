function EditOptions({
  draftQuestion,
  questions,
  isEditorFormOpen,
  onQuestionChange,
  onOptionChange,
  onAnswerChange,
  onSaveQuestion,
  onEditQuestion,
  onAddNewQuestion,
  onCloseForm,
}) {
  return (
    <section className="editor-layout">
      <div>
        <h2>Questions</h2>
        <div className="question-list">
          {questions.map((question, index) => (
            <article key={question.id} className="question-list-item">
              <div>
                <p className="question-list-index">Question {index + 1}</p>
                <h3>{question.question}</h3>
                <p className="question-list-answer">Correct answer: {question.answer}</p>
              </div>
              <button
                type="button"
                className="secondary-button"
                onClick={() => onEditQuestion(question)}
              >
                Edit
              </button>
            </article>
          ))}
        </div>
        <button type="button" className="add-question-button" onClick={onAddNewQuestion}>
          +
        </button>
      </div>

      {isEditorFormOpen && (
        <div>
          <h2>{draftQuestion.id ? "Edit question" : "Add question"}</h2>

          <label className="field-group">
            <span>Question</span>
            <input
              type="text"
              value={draftQuestion.question}
              onChange={(event) => onQuestionChange(event.target.value)}
              placeholder="Enter your question"
            />
          </label>

          <div className="options-editor-grid">
            {draftQuestion.options.map((option, index) => (
              <label key={index} className="field-group">
                <span>Option {index + 1}</span>
                <input
                  type="text"
                  value={option}
                  onChange={(event) => onOptionChange(index, event.target.value)}
                  placeholder={`Answer choice ${index + 1}`}
                />
              </label>
            ))}
          </div>

          <label className="field-group">
            <span>Correct Answer</span>
            <select
              value={draftQuestion.answer}
              onChange={(event) => onAnswerChange(event.target.value)}
            >
              <option value="">Select the correct answer</option>
              {draftQuestion.options
                .filter((option) => option.trim())
                .map((option, index) => (
                  <option key={`${option}-${index}`} value={option}>
                    {option}
                  </option>
                ))}
            </select>
          </label>

          <div className="editor-form-actions">
            <button type="button" className="primary-button" onClick={onSaveQuestion}>
              {draftQuestion.id ? "Save Changes" : "Add Question"}
            </button>
            <button type="button" className="secondary-button" onClick={onCloseForm}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default EditOptions;
