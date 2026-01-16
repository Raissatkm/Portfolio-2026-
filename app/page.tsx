import homeStyles from "./home.module.css"
import cardStyles from "./card.module.css"
import { AluraQuizLogo } from "./components/AluraquizLogo"

export default function Page() {
  return (
    <main className={homeStyles.homeScreen} style={{flex:1}}>
      <div style={{
        maxWidth:"350px",
        display:"flex", justifyContent:"center",
        marginBottom: "24px"
      }}>
      <AluraQuizLogo />
      </div>
      <div className={cardStyles.card}>
      <header className={cardStyles.cardHeader}>
      <h1 className={cardStyles.cardHeaderTitle}>Teste suas Habilidades</h1>
      </header>
      <section className={cardStyles.cardBody}>
      <p>
        Teste seus conhecimentos sobre o universo Marvel e divirta-se Criando um AluraQuiz!
      </p>
      <p>
        FORMULÁRIO Botão
      </p>
      </section>
  </div>
  <footer>
        <p>
          Orgulhosamente criado com DevSoltinho e  a Alura
        </p>
      </footer>
    </main>
  )
}