import React, {Component} from "react";
import Options from "./Option";

class Question extends Component{
    render() {
        const {question, questionNumber, totalQuestions, onOptionSelect} = this.props;

        return(
            <div className="question-card">
                <p className="eyebrow">Question {questionNumber} of {totalQuestions}</p>
                <h2>{question.question}</h2>
                <div className="mt-3 mb-2">
                    <Options
                        options={question.options}
                        onOptionSelect={onOptionSelect}
                    />
                </div>
            </div>
        )
    }
}

export default Question;
