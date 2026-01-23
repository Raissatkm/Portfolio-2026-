"use client";
import React from "react";
import { AluraQuizLogo } from "../components/AluraQuizLogo";
import { Card } from "../components/Card";
import { Footer } from "../components/Footer";
import homeStyles from "../home.module.css";
import config from "../config.json";
import { Alternative } from "../components/Alternative";

const questions = config.questions;

const answerStates = {
  DEFAULT: "DEFAULT",
  ERROR: "ERROR",
  SUCCESS: "SUCCESS",
} as const;

export default function GameScreen() {
  const [answerState, setAnswerState] =
    React.useState<keyof typeof answerStates>(answerStates.DEFAULT);

  const [currentQuestion, setCurrentQuestion] = React.useState(0);

  const questionNumber = currentQuestion + 1;
  const question = questions[currentQuestion];
  const isLastQuestion = questionNumber === questions.length;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const alternative = formData.get("alternative");

    const isCorrectAnswer = alternative === question.answer;

    if (isCorrectAnswer) {
      setAnswerState(answerStates.SUCCESS);
    } else {
      setAnswerState(answerStates.ERROR);
    }

    setTimeout(() => {
      if (isLastQuestion) {
        alert("Você conclui o desafio!")
        return;
      }
        setCurrentQuestion(currentQuestion + 1);
        setAnswerState(answerStates.DEFAULT);
      
    }, 2* 1000);
  }

  return (
    <main className={homeStyles.homeScreen}>
      <section className={homeStyles.container}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "24px",
          }}
        >
          <AluraQuizLogo />
        </div>

        <Card headerTitle={`Pergunta ${questionNumber} de ${questions.length}`}>
          <h1>{question.title}</h1>
          <p>{question.description}</p>

          <form onSubmit={handleSubmit}>
            {question.alternatives.map((alternative, index) => (
              <Alternative
                key={`${alternative}-${index}`}
                label={alternative}
                order={index}
              />
            ))}

            {answerState === answerStates.DEFAULT && (
              <button type="submit">Confirmar</button>
            )}

            <p style={{ textAlign: "center" }}>
              {answerState === answerStates.ERROR && "❌"}
              {answerState === answerStates.SUCCESS && "✅"}
            </p>
          </form>
        </Card>

        <Footer />
      </section>
    </main>
  );
}
