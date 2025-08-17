import React from "react";
import ReactDOM from "react-dom/client";
import "./style.css";
import Quiz from "./Quiz";
import { QuizProvider } from "./contexts/quiz";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Welcome } from "./Welcome";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // <React.StrictMode>
  <QuizProvider>
    {/* <BrowserRouter> */}
    <Router>
      {/* <div>
        <link to="/">Welcome</link>
        <link to="/quiz">Quiz</link>
      </div> */}
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/quiz" element={<Quiz />} />
      </Routes>
    </Router>
    {/* </BrowserRouter> */}
    {/* <Welcome /> */}
    {/* <Quiz /> */}
  </QuizProvider>
  // </React.StrictMode>
);
