import "./App.css";

function App() {
  return (
    <div className="portfolio">
      {/* Navbar */}
      <header className="navbar">
        <h1 className="logo">Welleza Amper</h1>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      
      <section className="hero" id="home">
        <div className="hero-text">
          <h2>Hello Good Day, I'm Welleza Amper </h2>
          <h3>20 Years Old</h3>

          <p>
            I am a motivated and hardworking student who enjoys learning new
            things and improving my skills. I believe that dedication,
            discipline, and curiosity are important in achieving personal and
            academic goals. I always try to challenge myself, stay organized,
            and give my best effort in everything I do.
          </p>

          <button>View Projects</button>
        </div>
      </section>

      
      <section className="about" id="about">
        <h2>About Me</h2>

        <p>
          I am a goal-oriented person who values education and personal growth.
          I enjoy managing my time effectively, completing tasks responsibly,
          and learning from every experience. I am passionate about building my
          future through hard work, continuous learning, and self-improvement.
        </p>
      </section>

      
      <section className="projects" id="projects">
        <h2>My Projects</h2>

        <div className="project-cards">
          <div className="card">
            <h3>Portfolio Website</h3>
            <p>A modern personal portfolio built with React.</p>
          </div>

          <div className="card">
            <h3>Todo App</h3>
            <p>A simple task manager application.</p>
          </div>

          <div className="card">
            <h3>Weather App</h3>
            <p>Shows live weather using an API.</p>
          </div>
        </div>
      </section>

      
      <section className="contact" id="contact">
        <h2>Contact Me</h2>

        <p>Email: wellezaamper@gmail.com</p>

        <button>Send Message</button>
      </section>

      
      <footer className="footer">
        <p>© 2026 Welleza Amper | Portfolio Website</p>
      </footer>
    </div>
  );
}

export default App;