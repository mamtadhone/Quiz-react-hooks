import { createContext, useReducer } from "react";
import { normalizeQuestions, shuffleAnswers } from "../helpers";
// import { Welcome } from "../Welcome";

const initialState = {
  currentQuestionIndex: 0,
  questions: [],
  showResults: false,
  answers: [],
  currentAnswer: "",
  correctAnswersCount: 0,
  error: null,
  nextButtonValue: "next Question",
  selectedAnswers: [],
};

const reducer = (state, action) => {
  switch (action.type) {
    case "SERVER_ERROR": {
      return {
        ...state,
        error: action.payload,
      };
    }

    case "NEXT_QUESTION": {
      const showResults =
        state.currentQuestionIndex === state.questions.length - 1;
      const currentQuestionIndex = showResults
        ? state.currentQuestionIndex
        : state.currentQuestionIndex + 1;

      const answers = showResults
        ? []
        : shuffleAnswers(state.questions[currentQuestionIndex]);

      // state.currentQuestionIndex === state.questions.length
      //   ? (state.nextButtonValue = "Submit")
      //   : state.nextButtonValue;

      return {
        ...state,
        currentQuestionIndex,
        showResults,
        answers,
        currentAnswer: "",
      };
    }

    case "LOADED_QUESTION": {
      const normalizedQuestions = normalizeQuestions(action.payload);
      return {
        ...state,
        questions: normalizedQuestions,
        answers: shuffleAnswers(normalizedQuestions[0]),
      };
    }

    case "RESTART": {
      return initialState;
    }

    case "SELECT_ANSWER": {
      const selectedAnswersList = state.selectedAnswers;
      selectedAnswersList.push(action.payload);
      const correctAnswersCount =
        action.payload ===
        state.questions[state.currentQuestionIndex].correctAnswer
          ? state.correctAnswersCount + 1
          : state.correctAnswersCount;

      return {
        ...state,
        currentAnswer: action.payload,
        correctAnswersCount: correctAnswersCount,
        selectedAnswers: selectedAnswersList,
      };
    }

    default: {
      return state;
    }
  }
  //   if (action.type === "NEXT_QUESTION") {
  //     const showResults =
  //       state.currentQuestionIndex === state.questions.length - 1;
  //     const currentQuestionIndex = showResults
  //       ? state.currentQuestionIndex
  //       : state.currentQuestionIndex + 1;

  //     const answers = showResults
  //       ? []
  //       : shuffleAnswers(state.questions[currentQuestionIndex]);
  //     return {
  //       ...state,
  //       currentQuestionIndex,
  //       showResults,
  //       answers,
  //     };
  //   }

  //   if (action.type === "RESTART") {
  //     return initialState;
  //   }
  //   return state;
};

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const value = useReducer(reducer, initialState);
  return (
    <QuizContext.Provider value={value}> {children} </QuizContext.Provider>
  );
};
