import { Link, useParams } from 'react-router-dom'
import { getProject } from '../data/content'
import { useLanguage } from '../i18n/useLanguage'
import NotFound from './NotFound'

const linkLabels = {
  demo: 'demoLabel',
  admin: 'adminLabel',
  repo: 'repoLabel',
  repoBackend: 'repoBackendLabel',
  swagger: 'swaggerLabel',
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const { language, t } = useLanguage()
  const project = getProject(slug)

  if (!project) return <NotFound />

  const copy = project[language]

  return (
    <main id="contenido" className="wrap project-detail">
      <Link className="text-link" to="/#proyectos">
        {t.backHome}
      </Link>
      <p className="kicker">{copy.course}</p>
      <h1>{project.title}</h1>
      <p className="lead">{copy.summary}</p>

      <dl className="meta-list">
        <div>
          <dt>{t.courseLabel}</dt>
          <dd>{copy.course}</dd>
        </div>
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

      <section>
        <h2>{t.linksTitle}</h2>
        <ul className="plain-list">
          {project.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noreferrer">
                {t[linkLabels[link.key]]}: {link.href.replace('https://', '')}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
