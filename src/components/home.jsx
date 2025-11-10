import { useEffect } from 'react';
import './home.css';

function Home() {
  useEffect(() => {
    const homeSection = document.getElementById('home');

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      // Quanto mais rolar, mais blur (limitado a 10px)
      const blurValue = Math.min(scrollTop / 50, 10);
      homeSection.style.filter = `blur(${blurValue}px)`;
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home">
      <div>
        <span>Hello Word!</span>
        <h1>
          <span className="tag">&lt;</span>
          Andreu Maleski
          <span className="tag">/&gt;</span>
        </h1>
        <p>Desenvolvedor Front-End</p>
        <div class="donwload-cv"> <a href="arquivos/CV-AndrewMaleski.pdf" download="Curriculo-Andrew-Maleski.pdf" class="btn">
  📄 Baixar CV
</a></div>
      </div>

      
    </section>
  );
}

export default Home;
