import { useEffect, useState, type ReactNode } from 'react'
import { projetos, redes, stack } from './data'

// revela elementos .revela quando entram na tela
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.revela')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('visivel'), io.unobserve(e.target))),
      { threshold: 0.15 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function useTema() {
  const [tema, setTema] = useState(() => document.documentElement.dataset.theme ?? 'dark')
  useEffect(() => {
    document.documentElement.dataset.theme = tema
    try { localStorage.setItem('theme', tema) } catch { /* sem storage, só não lembra */ }
  }, [tema])
  return [tema, () => setTema((t) => (t === 'dark' ? 'light' : 'dark'))] as const
}

// título que surge palavra por palavra
function Titulo({ children }: { children: string }) {
  return (
    <h2 className="titulo revela" aria-label={children}>
      {children.split(' ').map((p, i) => (
        <span key={i} aria-hidden style={{ transitionDelay: `${i * 80}ms` }}>{p}&nbsp;</span>
      ))}
    </h2>
  )
}

function Secao({ id, num, titulo, children }: { id: string; num: string; titulo: string; children: ReactNode }) {
  return (
    <section id={id} className="secao">
      <p className="num">{num}</p>
      <Titulo>{titulo}</Titulo>
      {children}
    </section>
  )
}

export default function App() {
  const [tema, alternarTema] = useTema()
  useReveal()

  return (
    <>
      <header className="topo">
        <a href="#inicio" className="logo">Rafael<span>.</span>Brito</a>
        <nav aria-label="Seções">
          <a href="#sobre">Sobre</a>
          <a href="#stack">Stack</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </nav>
        <button className="tema" onClick={alternarTema} aria-label="Alternar modo claro/escuro">
          <i className={tema === 'dark' ? 'ri-moon-line' : 'ri-sun-line'} />
        </button>
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="avatar-wrap">
            <img src="foto.jpg" alt="Foto de Rafael Brito" className="avatar" width={800} height={1067} />
          </div>
          <p className="handle">@Rafaelnascimento64</p>
          <h1><span>Olá, eu sou</span> <span className="grad">Rafael Brito</span></h1>
          <p className="hero-sub">
            Estudante do 6º semestre de Desenvolvimento de Software Multiplataforma na FATEC Zona Leste, com foco em backend e desenvolvimento web.
          </p>
          <div className="acoes">
            <a className="btn btn-cheio" href="#projetos"><i className="ri-folder-3-line" /> Ver projetos</a>
            <a className="btn btn-linha" href="https://www.linkedin.com/in/rafael-brito-2336222b5/" target="_blank" rel="noopener"><i className="ri-linkedin-box-line" /> LinkedIn</a>
          </div>
        </section>

        <Secao id="sobre" num="01" titulo="Sobre mim">
          <div className="sobre revela">
            <p>Me chamo Rafael Brito, tenho 20 anos e sou de São Paulo. Atualmente curso o 6º semestre de Desenvolvimento de Software Multiplataforma (DSM) na FATEC Zona Leste.</p>
            <p>Tenho muito gosto por tecnologia e estou sempre em busca de novos conhecimentos, com foco especial em backend e desenvolvimento web, mas também com conhecimento na área de dados.</p>
          </div>
        </Secao>

        <Secao id="stack" num="02" titulo="Linguagens e tecnologias">
          <ul className="stack revela">
            {stack.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </Secao>

        <Secao id="projetos" num="03" titulo="Projetos">
          <p className="secao-sub revela">Projetos desenvolvidos em equipe na FATEC-ZL, semestre a semestre, dos quais participei.</p>
          <div className="projetos">
            {projetos.map((p) => (
              <article key={p.titulo} className="projeto revela">
                <div className="projeto-img">
                  {p.imagem
                    ? <img src={p.imagem} alt={`Tela do ${p.titulo}`} loading="lazy" />
                    : <span className="projeto-nome" aria-hidden>{p.titulo}</span>}
                </div>
                <div className="projeto-info">
                  <small>{p.semestre}</small>
                  <h3>{p.titulo}</h3>
                  <p>{p.descricao}</p>
                  <ul className="tags">{p.tecnologias.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="links">
                    {p.links.map((l) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noopener"><i className={l.icon} /> {l.label}</a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Secao>

        <Secao id="contato" num="04" titulo="Vamos conversar?">
          <p className="secao-sub revela">Aberto a oportunidades de estágio e projetos em backend e web.</p>
          <div className="redes revela">
            {redes.map((r) => (
              <a key={r.label} href={r.url} target="_blank" rel="noopener" className="rede"><i className={r.icon} /> {r.label}</a>
            ))}
          </div>
        </Secao>
      </main>

      <footer className="rodape">
        <p>© {new Date().getFullYear()} Rafael Brito</p>
        <a href="#inicio">Voltar ao topo <i className="ri-arrow-up-line" /></a>
      </footer>
    </>
  )
}
