import { useContext, useEffect } from "react";
import { QuizContext } from "./contexts/quiz";
import Question from "./Question";

const Quiz = () => {
  const [quizState, dispatch] = useContext(QuizContext);
  const apiUrl =
    "https://opentdb.com/api.php?amount=5&category=31&difficulty=easy&type=multiple&encode=url3986";

  useEffect(() => {
    if (quizState.questions.length > 0 || quizState.error) {
      return;
    }
    console.log("initial");
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => {
        console.log("data", data);
        dispatch({ type: "LOADED_QUESTION", payload: data.results });
      }, [])
      .catch((err) => {
        console.log("err", err.messege);
        dispatch({ type: "SERVER_ERROR", payload: err.message });
      });
  });

  return (
    <div className="quiz">
      {quizState.error && (
        <div className="results">
          <div className="congratulations">ERROR</div>
          <div className="results-info">
            <div>{quizState.error}</div>
          </div>
        </div>
      )}

      {quizState.showResults && (
        <div className="results">
          <div className="congratulations">Congratulations</div>
          <div className="results-info">
            <div>You have completed the quiz.</div>
            <div>
              You have got {quizState.correctAnswersCount} of{" "}
              {quizState.questions.length}
            </div>
          </div>
          <div
            className="next-button"
            onClick={() => dispatch({ type: "RESTART" })}
          >
            Restart
          </div>

          <div>
            <div className="results-info"> Summary</div>
            <div>
              <table>
                <thead>
                  <tr>
                    <th>Questions</th>
                    <th>Your Answer</th>
                    <th>Correct Answer</th>
                  </tr>
                </thead>
                <tbody>
                  console.log(data)
                  {quizState.questions.map((ques, index) => (
                    <tr>
                      <td>{ques.question} ----------------</td>
                      <td>{quizState.selectedAnswers[index]}</td>
                      <td>{ques.correctAnswer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {!quizState.showResults && quizState.questions.length > 0 && (
        <div>
          <div className="continue-name">{quizState.userName}</div>
          <div className="score">
            Question {quizState.currentQuestionIndex + 1}/
            {quizState.questions.length}
          </div>
          <Question />
          <div
            className="next-button"
            onClick={() => dispatch({ type: "NEXT_QUESTION" })}
          >
            {quizState.currentQuestionIndex === quizState.questions.length - 1
              ? "Submit"
              : "next Question"}
          </div>
        </div>
      )}
    </div>
  );
};

export default Quiz;
