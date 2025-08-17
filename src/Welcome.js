import { useContext } from "react";
import { QuizContext } from "./contexts/quiz";
import { useNavigate } from "react-router-dom";

export const Welcome = () => {
  const navigate = useNavigate();
  const [quizState, dispatch] = useContext(QuizContext);
  const handleOnClick = () => {
    dispatch({
      type: "START_QUIZ",
      payload: document.getElementById("fname").value,
    });

    navigate("/Quiz");
  };

  return (
    <div>
      <div className="congratulations">Welcome to the online Quiz..!</div>
      please enter your details..
      <form>
        <label htmlFor="fname">First name:</label>
        <input type="text" id="fname" name="fname" />
        <label htmlFor="email">Email ID:</label>
        <input type="email" id="email" name="email" />
      </form>
      <div className="next-button" onClick={handleOnClick}>
        Start Quiz
      </div>
    </div>
  );
  // const FName = document.getElementById("fname");
};
