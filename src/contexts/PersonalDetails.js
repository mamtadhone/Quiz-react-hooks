import { createContext, useReducer } from "react";
const userDetails = {
  userName: "",
};

const reducer = (state, action) => {
  if (action.type === "START_QUIZ") {
    return {
      ...state,
      userName: action.payload,
    };
    console.log(state.userName);
  }
  return state;
};
