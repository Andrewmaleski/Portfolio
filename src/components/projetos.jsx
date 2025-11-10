import cardimg from '../assets/embreve.png';
import './projetos.css';

function Projetos() {
  return (
    <section id="projetos">
      <div className="container">
      <h2>Meus Projetos</h2>
      <div className='container-cards'>
      <div className="cards"> 
        <div className="l1"> <img src={cardimg} alt="" /></div>
        <div className="l2"> <h2>PHP Laravel</h2> <p>Lorem ipsum dolor sit amet auctor purus non metus auctor, erdiet diam.</p></div>
        <button> Espiar</button>
      </div>
      </div>
      </div>
    </section>
  );
}

export default Projetos;