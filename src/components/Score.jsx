import React, { Component } from 'react';
import '../App.css'
import icon20 from '../img/20.png';
import icon40 from '../img/40.png';
import icon60 from '../img/60.png';
import icon80 from '../img/80.png';
import icon100 from '../img/100.png';

class Score extends Component {
    render() {
        const { score, totalQuestions, onRestart } = this.props;
        const percentage = Math.round((score / totalQuestions) * 100);

        let resultText = "";
        let image ="";

        if (percentage <= 20) {
            image = icon20;
            resultText = "HUMM!";
        } else if (percentage <= 40) {
            image = icon40;
            resultText = "YOU CAN IMPROVE";
        } else if (percentage <= 60) {
            image = icon60;
            resultText = "NOT BAD BUT...";
        } else if (percentage <= 80) {
            image = icon80;
            resultText = "GOOD";
        } else {
            image = icon100;
            resultText = "AMAZING";
        }

        return (
            <div className="score-card">
                <p className="eyebrow">Results</p>
                <img src={image} alt="percentage icon" className="percent-icon" />
                <h2>{resultText} : {percentage}%</h2>
                <button type="button" className="primary-button" onClick={onRestart}>
                    Play Again
                </button>
            </div>
        );
    }
}

export default Score;
