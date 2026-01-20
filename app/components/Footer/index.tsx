import { AluraQuizLogo } from "../AluraLogo";
import footerStyles from "./footer.module.css";


export function Footer(){
    return(
        <footer className={footerStyles.footer}>
            <AluraQuizLogo />
            <p>
                Orgulhosamente criado com o <br/> DevSoltinho e Alura
            </p>
        </footer>
    )
}