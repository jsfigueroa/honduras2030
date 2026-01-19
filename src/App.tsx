import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <header className="app-header">
        <h1>🇭🇳 Honduras 2030 - Nación de Talento</h1>
        <p className="subtitle">Acompañamiento estratégico para el futuro de Honduras</p>
      </header>

      <main className="app-main">
        <section className="hero">
          <h2>Proyectos de Alto Impacto</h2>
          <p>
            Trabajamos en 6 áreas claves para el desarrollo económico y social de Honduras,
            enfocados en construir una nación de talento y oportunidades.
          </p>
        </section>

        <section className="areas">
          <h3>Áreas de Enfoque</h3>
          <div className="areas-grid">
            <div className="area-card">
              <div className="icon">📚</div>
              <h4>Educación</h4>
              <p>Fortalecimiento del sistema educativo y formación de talento</p>
            </div>
            <div className="area-card">
              <div className="icon">💼</div>
              <h4>Empleo</h4>
              <p>Generación de oportunidades laborales sostenibles</p>
            </div>
            <div className="area-card">
              <div className="icon">🏗️</div>
              <h4>Infraestructura</h4>
              <p>Desarrollo de infraestructura moderna y eficiente</p>
            </div>
            <div className="area-card">
              <div className="icon">🌱</div>
              <h4>Sostenibilidad</h4>
              <p>Proyectos ambientalmente responsables</p>
            </div>
            <div className="area-card">
              <div className="icon">🤝</div>
              <h4>Inclusión Social</h4>
              <p>Equidad y oportunidades para todos</p>
            </div>
            <div className="area-card">
              <div className="icon">💡</div>
              <h4>Innovación</h4>
              <p>Tecnología y emprendimiento para el futuro</p>
            </div>
          </div>
        </section>

        <section className="cta">
          <h3>Únete a la Transformación</h3>
          <p>Juntos construimos el Honduras del 2030</p>
          <div className="counter">
            <button onClick={() => setCount((count) => count + 1)}>
              Compromisos: {count}
            </button>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>&copy; 2024 Honduras 2030 - Nación de Talento</p>
      </footer>
    </div>
  )
}

export default App
