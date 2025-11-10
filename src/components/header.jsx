import './Header.css';


function header() {
    return(
    <header id="header-top">
      <div className="header-side1"> 
        <span className="neon-text"> Andreu Maleski 😄 </span>
      </div>
      <nav className="header-side2">
        <ul className="header-menus">
          <li><a href="#home">Início</a></li>
          <li><a href="#sobre">Sobre</a></li>
          <li><a href="#projetos">Projetos</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
      </nav>
      
    </header>
    );

}

export default header;