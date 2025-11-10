import perfil from '../assets/perfil.jpeg';
import './sobre.css';

function Sobre() {
  return (
    <section id="sobre">
      
      <div className="side1">
        <div className='hold'> <img src={perfil} alt="Minha foto de perfil" /></div>
      
      </div>
      <div className="side2"> 
        <div>
      <h2>Sobre mim</h2>
      <p>Sou um desenvolvedor apaixonado por criar interfaces modernas, elegantes e funcionais.
       Tenho grande interesse por tecnologia e estou sempre buscando aprender coisas novas. 
       Além da programação, também sou entusiasta de atividades físicas, natureza e jogos online.
        Gosto de conversar, trocar ideias e explorar diferentes formas de criatividade. 
        Nas horas vagas, sou gamer e pai orgulhoso de duas gatinhas
      </p>
      </div>
      </div>
      
    </section>
  );
}

//Freepik insta

export default Sobre;