import { Link } from 'react-router-dom'
import CopyEmailButton from '../components/CopyEmailButton'
import CvDownloadButton from '../components/CvDownloadButton'
import { contact, getProjectDemo, mailtoHref, projects } from '../data/content'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/useLanguage'

export default function Home() {
  const { language, t } = useLanguage()
  usePageTitle(t.homeTitle)

  return (
    <main id="contenido" tabIndex={-1}>
      <section className="hero wrap">
        <p className="kicker">{t.heroKicker}</p>
        <h1>{t.heroTitle}</h1>
        <p className="lead">{t.heroLead}</p>
        <div className="hero-actions">
          <a className="btn" href="#proyectos">
            {t.heroCtaProjects}
          </a>
          <CvDownloadButton className="btn btn-cv" showIcon />
          <a className="btn btn-ghost" href="#contacto">
            {t.heroCtaContact}
          </a>
        </div>
      </section>

      <section className="section wrap" id="sobre-mi">
        <h2>{t.aboutTitle}</h2>
        <p>{t.aboutBody}</p>
        <h3>{t.educationTitle}</h3>
        <ul className="plain-list">
          {t.educationItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section wrap" id="tecnologias">
        <h2>{t.skillsTitle}</h2>
        <p className="section-lead">{t.skillsLead}</p>
        <div className="skill-grid">
          {t.skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li className={item.inProjects ? 'is-used' : undefined} key={item.name}>
                    {item.name}
                    {item.inProjects ? (
                      <span className="visually-hidden"> ({t.skillUsed})</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap" id="proyectos">
        <h2>{t.projectsTitle}</h2>
        <p>{t.projectsLead}</p>
        <div className="project-grid">
          {projects.map((project) => {
            const copy = project[language]
            const demo = getProjectDemo(project)
            return (
              <article className="project-card" key={project.slug}>
                <img
                  className="project-cover"
                  src={project.image}
                  alt={copy.imageAlt}
                  width="1280"
                  height="800"
                />
                <p className="kicker">{copy.courseShort}</p>
                <h3>{project.title}</h3>
                <p>{copy.summary}</p>
                <ul className="tag-list">
                  {project.stack.slice(0, 5).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="project-card-actions">
                  <Link className="text-link" to={`/proyectos/${project.slug}`}>
                    {t.viewProject}
                    <span className="visually-hidden">: {project.title}</span>
                  </Link>
                  {demo ? (
                    <a
                      className="text-link project-demo-link"
                      href={demo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.viewDemo}
                      <span className="visually-hidden">
                        : {project.title} ({t.opensNewTab})
                      </span>
                    </a>
                  ) : null}
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="section wrap" id="contacto">
        <h2>{t.contactTitle}</h2>
        <p>{t.contactLead}</p>
        <ul className="contact-list">
          <li>
            <span>{t.emailLabel}</span>
            <div className="contact-email">
              <a href={mailtoHref(t.mailSubject)}>{contact.email}</a>
              <CopyEmailButton />
            </div>
          </li>
          <li>
            <span>{t.linkedinLabel}</span>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/rafael-barberi-informatica
              <span className="visually-hidden"> ({t.opensNewTab})</span>
            </a>
          </li>
          <li>
            <span>{t.githubLabel}</span>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              github.com/RafaelBarberiS
              <span className="visually-hidden"> ({t.opensNewTab})</span>
            </a>
          </li>
        </ul>
        <CvDownloadButton className="btn contact-cv" showIcon />
      </section>
    </main>
  )
}
