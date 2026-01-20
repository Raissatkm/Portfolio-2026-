import { AluraQuizLogo } from "../components/AluraQuizLogo";
import { Card } from "../components/Card"
import { Footer } from "../components/Footer";
import homeStyles from "../home.module.css"
import config from "../config.json";

const questions = config.questions;



export  default function GameScreen(){
    const currentQuestion= 0;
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
                
            </Card>
            <Footer />
            </section>
        </main>
    );
}