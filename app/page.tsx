import homeStyles from "./home.module.css"
import { AluraQuizLogo } from "./components/AluraQuizLogo"
import { Footer } from "./components/Footer"
import { Card } from "./components/Card"

export default function Page() {
  return (
    <main className={homeStyles.homeScreen} style={{flex:1}}>
      <section className={homeStyles.container}>
      <div style={{
        display:"flex", justifyContent:"center",
        marginBottom: "24px"
      }}>
      <AluraQuizLogo />
      </div>
  <Card
  headerTitle="Teste suas habilidades">
     <p style={{ marginBottom: "32px" }}>
          Teste seus conhecimentos sobre o universo Marvel e divirta-se criando um AluraQuiz!
        </p>

        <p>
          FORMULÁRIO Botão
        </p>
        <a href="/game">
        Jogar
        </a>
  </Card>
  <Footer/>
  </section>
    </main>
  )
}