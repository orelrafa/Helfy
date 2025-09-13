import { useLoaderData } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Trivia = () => {
  const questions = useLoaderData();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);

  useEffect(() => {
    if (timeLeft === 0) {
      handleNextQuestion(false);
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleAnswerClick = (selectedAnswer) => {
    const currentQuestion = questions[currentQuestionIndex];

    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore((prevScore) => prevScore + 1);
    }

    handleNextQuestion(true);
  };

  const handleNextQuestion = (isAnswered) => {
    setTimeLeft(10);
    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
    } else {
      setGameFinished(true);
    }
  };

  if (gameFinished) {
    return (
      <div className="trivia-container">
        <div className="trivia-card">
          <h1>Trivia Game</h1>
          <p>
            Your Score: {score} / {questions.length}
          </p>
          <div className="trivia-try-again">
            <button
              className="trivia-play-again"
              onClick={() => window.location.reload()}
            >
              Play Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="trivia-container">
      <div className="trivia-card">
        <h1>Trivia Game</h1>
        <div className="question-container">
          <h2>{currentQuestion.question}</h2>
          <div className="progress-container">
            <div
              className="progress-bar"
              style={{ width: `${(timeLeft / 10) * 100}%` }}
            ></div>
            <p>{timeLeft} seconds left</p>
          </div>
          <ul className="options-list">
            {currentQuestion.options.map((option, index) => (
              <li
                key={index}
                className="option-item"
                onClick={() => handleAnswerClick(option)}
              >
                {option}
              </li>
            ))}
          </ul>
        </div>
        <p>
          Question {currentQuestionIndex + 1} of {questions.length}
        </p>
      </div>
    </div>
  );
};

export default Trivia;
