import { Link, useParams } from 'react-router-dom'
import ProjectLinks from '../components/ProjectLinks'
import { getProject, projects } from '../data/content'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/useLanguage'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { language, t } = useLanguage()
  const project = getProject(slug)
  const projectIndex = projects.findIndex((item) => item.slug === slug)
  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null
  const nextProject =
    projectIndex >= 0 && projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null

  usePageTitle(project ? `${project.title} · Rafael Barberi` : `${t.notFoundTitle} · Rafael Barberi`)

  if (!project) return <NotFound />

  const copy = project[language]

  return (
    <main id="contenido" className="wrap project-detail reveal" tabIndex={-1}>
      <Link className="text-link" to="/#proyectos">
        {t.backToProjects}
      </Link>
      <p className="kicker">{copy.course}</p>
      <h1>{project.title}</h1>
      <p className="lead">{copy.summary}</p>

      <section className="project-links-top">
        <h2>{t.linksTitle}</h2>
        <ProjectLinks links={project.links} />
      </section>

      <img
        className="project-cover project-cover-detail"
        src={project.image}
        alt={copy.imageAlt}
        width="1280"
        height="800"
      />

      <dl className="meta-list">
        <div>
          <dt>{t.roleLabel}</dt>
          <dd>{copy.role}</dd>
        </div>
        <div>
          <dt>{t.stackLabel}</dt>
          <dd>{project.stack.join(' · ')}</dd>
        </div>
      </dl>

      <section>
        <h2>{t.featuresTitle}</h2>
        <ul className="plain-list">
          {copy.features.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{t.techTitle}</h2>
        <ul className="plain-list">
          {copy.tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <nav className="project-pager" aria-label={t.projectNavLabel}>
        {previousProject ? (
          <Link to={`/proyectos/${previousProject.slug}`}>
            <span>{t.prevProject}</span>
            <strong>{previousProject.title}</strong>
          </Link>
        ) : (
          <span />
        )}
        {nextProject ? (
          <Link className="pager-next" to={`/proyectos/${nextProject.slug}`}>
            <span>{t.nextProject}</span>
            <strong>{nextProject.title}</strong>
          </Link>
        ) : null}
      </nav>
    </main>
  )
}
