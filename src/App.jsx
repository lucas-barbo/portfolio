import { useState } from 'react'

const skills = [
  { name: 'HTML & CSS', level: 90 },
  { name: 'JavaScript', level: 70 },
  { name: 'React', level: 50 },
  { name: 'Java', level: 20 },
  { name: 'Python', level: 30 },
  { name: 'Excel', level: 40 },
]

const projects = [
  {
    id: 'compras',
    type: 'Micro-Serviços',
    title: 'Compras',
    year: '2026',
    description: 'Projeto de sistemas distribuido para trabalho de faculdade.',
    link: 'https://github.com/lucas-barbo/modulo-compras',
    tags: ['Python', 'FastAPI', 'SQLite'],
    accent: 'orange',
  },
  {
    id: 'express',
    type: 'Backend',
    title: 'Express Project',
    year: '2025',
    description: 'Projeto de estudo de desenvolvimento backend usando Express.js. Para aprender a arquitetura MVC.',
    link: 'https://github.com/lucas-barbo/express_project',
    tags: ['Express.js', 'HandleBars', 'JavaScript'],
    accent: 'yellow',
  },
  {
    id: 'Finkado',
    type: 'App Desktop',
    title: 'Finkado',
    year: '2026',
    description: 'Aplicação desktop básica para controle financeiro pessoal, desenvolvida em Python.',
    link: 'https://github.com/lucas-barbo/finkado',
    tags: ['Jenkins', 'Python', 'SQLite'],
    accent: 'cream',
  },
]

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>
}

function SectionTitle({ eyebrow, number, title, text, align = 'left' }) {
  return (
    <div className={`section-title ${align === 'center' ? 'is-centered' : ''}`}>
      <p className="eyebrow"><span>{number}</span>{eyebrow}</p>
      <h2>{title}</h2>

      {text && 
      <p className="section-copy">{text}</p>
      }
    </div>
  )
}

function SkillBar({ name, level }) {
  return (
    <div className="skill-bar">
      <div className="skill-label">
        <span>{name}</span>
        <span>{level}%</span>
      </div>
      <div className="skill-track" aria-label={`${name}: ${level}%`}>
        <span style={{ width: `${level}%` }} />
      </div>
    </div>
  )
}

function ProjectCard({ project, isActive, onSelect }) {
  return (
    <article className={`project-card ${project.accent} ${isActive ? 'is-active' : ''}`}>
      <div className="project-visual" aria-hidden="true">
        <span className="visual-grid" />
        <span className="visual-word">{project.title.split(' ')[0]}</span>
        <span className="visual-dot" />
      </div>
      <div className="project-content">
        <p>
          {project.type} <span>— {project.year}</span>
        </p>
        <h3>{project.title}</h3>
        <button type="button" onClick={()=>onSelect(project.id)} aria-expanded={isActive}>
          {isActive ? 'Ocultar detalhes' : 'Ver detalhes'} <ArrowIcon />
        </button>
        {isActive && (
          <div className="project-detail">
            <p>{project.description}</p>
            <a className="text-link" href={project.link} target="_blank" rel="noreferrer">GitHub ↗</a>
            <div>
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

function App() {
  const [selectedProject, setSelectedProject] = useState(null)

  function handleProjectSelect(id) {
    setSelectedProject((current) => (current === id ? null : id))
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Ir para o início">
          LB<span>.</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#projetos">Projetos</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">
              <span>01</span>
              Olá, eu sou
            </p>
            <h1>
              Lucas<br />
              <em>Barbosa.</em>
            </h1>
            <p className="hero-text">
              Estudante e desenvolvedor em formação. Sempre buscando evoluir minhas
              habilidades.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projetos">
                Ver projetos <ArrowIcon />
              </a>
              <a className="text-link" href="#sobre">
                Mais sobre mim <span>↓</span>
              </a>
            </div>
          </div>
          <div className="hero-photo-wrap">
            <div className="photo-shape" />
            <img
              className="hero-photo"
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85"
              alt="Foto de exemplo de Marina Costa"
            />
            <span className="hero-mark">LB</span>
          </div>
          <aside className="hero-side-note">
            PORTFÓLIO<br />2026 <span>✦</span>
          </aside>
        </section>

        <section className="about section" id="sobre">
          <div className="about-intro">
            <SectionTitle
              eyebrow="um pouco sobre mim"
              number="02"
              title={<>Sempre em busca de conhecimento.</>}
            />
          </div>
          <div className="about-text">
            <p>
              Sou um estudante apaixonado por tecnologia. Estou construindo meu caminho
              no desenvolvimento de software, sempre buscando aprender algo novo a cada
              projeto.
            </p>
            <p>
              Quando não estou codando, gosto de explorar referências visuais, ouvir
              música e ler um bom livro.
            </p>
          </div>
        </section>

        <section className="skills section" id="habilidades">
          <div className="skills-heading">
            <SectionTitle
              eyebrow="Habilidades"
              number="03"
              title={<>Habilidades<br /><em>em evolução.</em></>}
            />
            <p>
              Estas são algumas das ferramentas que uso e venho desenvolvendo nos meus
              estudos.
            </p>
          </div>
          <div className="skills-panel">
            {skills.map((skill) => (
              <SkillBar key={skill.name} {...skill} />
            ))}
          </div>
        </section>

        <section className="projects section" id="projetos">
          <SectionTitle
            eyebrow="Projetos e Ideias"
            number="04"
            title={<>Projetos pessoais<br /> de <em>estudo.</em></>}
            text="Clique em um projeto para conhecer melhor a ideia e as tecnologias usadas."
          />
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isActive={selectedProject === project.id}
                onSelect={handleProjectSelect}
              />
            ))}
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#inicio">
          LB<span>.</span>
        </a>
        <p>
          Feito com React + Vite e <span>✦</span> 2026
        </p>
      </footer>
    </>
  )
}

export default App
