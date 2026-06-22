import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [contador, setContador] = useState(0)
  const [cupom, setCupom] = useState('')
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    alert('Sistema de contagem iniciado')
  }, [])

  useEffect(() => {
    document.title = `Contagem: ${contador}`
  }, [contador])

  useEffect(() => {
    if (cupom === '') {
      return
    }

    if (cupom === 'PROMO10') {
      alert('Cupom aplicado com sucesso!')
    }
  }, [cupom])

  useEffect(() => {
    if (segundos === 10) {
      alert('Tempo limite atingido!')
      setSegundos(0)
    }
  }, [segundos])

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Exercícios de useEffect</h1>
          <p>Pratique os efeitos de montagem, dependências e temporizador.</p>
        </div>

        <div className="exercise-block">
          <h2>1. Contador de Títulos</h2>
          <p>Contador: {contador}</p>
          <button type="button" onClick={() => setContador((value) => value + 1)}>
            Incrementar contador
          </button>
        </div>

        <div className="exercise-block">
          <h2>2. Validador de Cupom</h2>
          <label htmlFor="cupom">Cupom:</label>
          <input
            id="cupom"
            type="text"
            value={cupom}
            onChange={(event) => setCupom(event.target.value)}
            placeholder="Digite PROMO10"
          />
        </div>

        <div className="exercise-block">
          <h2>3. Cronômetro com Limite</h2>
          <p>Segundos: {segundos}</p>
          <button type="button" onClick={() => setSegundos((value) => value + 1)}>
            Avançar 1s
          </button>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
