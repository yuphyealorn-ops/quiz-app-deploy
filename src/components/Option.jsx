import React, { Component } from 'react';

class Options extends Component {
    render() {
        const { options, onOptionSelect } = this.props;

        return (
            <div className='options'>
                {options.map((option, index) => (
                    <button
                        key={index}
                        type="button"
                        className="option-button"
                        onClick={() => onOptionSelect(option)}
                    >
                        {option}
                    </button>
                ))}
            </div>
        );
    }
}

export default Options;
