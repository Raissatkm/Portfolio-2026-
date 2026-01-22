"use client";
import React from "react";
import { AluraQuizLogo } from "../components/AluraQuizLogo";
import { Card } from "../components/Card"
import { Footer } from "../components/Footer";
import homeStyles from "../home.module.css"
import config from "../config.json";
import { Alternative } from "../components/Alternative";

const questions = config.questions;



export  default function GameScreen(){
    const [answerState, setAnswerState] = React.useState("");
    const [currentQuestion, setCurrentQuestion]= React.useState(0);
    const questionNumber = currentQuestion + 1;
    const question= questions[currentQuestion];

    
    return(
        <main className={homeStyles.homeScreen}>
          <section className={homeStyles.container}>
            <div style={{
                display:"flex", justifyContent:"center",
                marginBottom: "24px"
            }}
            >
             <AluraQuizLogo/>
            </div>    
            <Card
            headerTitle={`Pergunta ${questionNumber} de ${questions.length}`}
            >
                <h1>
                    {question.title}
                </h1>
                <p>
                    {question.description}
                </p>
                <form 
                onSubmit={(event) =>{
                    event.preventDefault();
                    const $questionInfo = event.target as HTMLFormElement;
                    const formData = new FormData($questionInfo);
                    const {alternative}= (Object.fromEntries(formData.entries()));

                    const isCorrectAnswer = alternative === question.answer;
                    setCurrentQuestion(currentQuestion + 1);
                }}
                >
                    
                    {question.alternatives.map((alternative, index) =>(
                        <Alternative
                        key={alternative + index}
                        label={alternative}
                        order={index}
                        />
                    ))}
                    {answerState === "" &&(
                            <button>
                            Confirmar
                            </button>
                    )}
                    {answerState === "error" &&(
                        "❌"
                    )}
                    {answerState === "sucesso" &&(
                        "✅"
                    )}
                </form>
            </Card>
            <Footer />
            </section>
        </main>
    );
}