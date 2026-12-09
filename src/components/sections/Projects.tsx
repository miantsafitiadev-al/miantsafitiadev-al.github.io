import { projects, emptyStateMessage } from '../../data/portfolio';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <header className="text-center mb-16">
          <h2 id="projects-title" className="section-title mb-4">
            Projets
          </h2>
          <p className="text-[var(--text-muted)] text-lg max-w-2xl mx-auto">
            Mes réalisations professionnelles et personnelles
          </p>
        </header>

        {projects.length === 0 ? (
          <div className="max-w-2xl mx-auto text-center">
            <Card hover={false} className="py-16 px-8">
              <div className="w-16 h-16 mx-auto mb-6 bg-[var(--accent-muted)] dark:bg-[var(--accent-muted-dark)] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-[var(--text)] mb-4">
                {emptyStateMessage.title}
              </h3>
              <p className="text-[var(--text-muted)] mb-8 max-w-md mx-auto leading-relaxed">
                {emptyStateMessage.description}
              </p>
              <Button
                variant="primary"
                onClick={() => window.open(emptyStateMessage.ctaUrl, '_blank', 'noopener,noreferrer')}
              >
                {emptyStateMessage.cta}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </Button>
            </Card>

            <div className="mt-12 p-6 bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl">
              <h4 className="font-medium text-[var(--text)] mb-3">Structure prévue pour les futurs projets</h4>
              <div className="grid sm:grid-cols-2 gap-4 text-sm text-[var(--text-muted)]">
                <div className="p-4 bg-[var(--bg)] rounded-lg">
                  <p className="font-medium text-[var(--text)] mb-1">Titre du projet</p>
                  <p>Description courte et accrocheuse</p>
                </div>
                <div className="p-4 bg-[var(--bg)] rounded-lg">
                  <p className="font-medium text-[var(--text)] mb-1">Technologies</p>
                  <p>React, TypeScript, Tailwind, etc.</p>
                </div>
                <div className="p-4 bg-[var(--bg)] rounded-lg">
                  <p className="font-medium text-[var(--text)] mb-1">Lien GitHub</p>
                  <p>Repository public avec code source</p>
                </div>
                <div className="p-4 bg-[var(--bg)] rounded-lg">
                  <p className="font-medium text-[var(--text)] mb-1">Lien démo</p>
                  <p>Version en ligne si applicable</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.id} className="group">
                <Card>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 flex-wrap">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs font-medium bg-[var(--accent-muted)] dark:bg-[var(--accent-muted-dark)] text-[var(--accent)] rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 text-xs font-medium text-[var(--text-muted)]">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-[var(--text-muted)] leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex items-center gap-4 pt-4 border-t border-[var(--border)]">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-[var(--accent)] hover:underline flex items-center gap-1"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                          </svg>
                          Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-[var(--accent)] hover:underline flex items-center gap-1"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Démo
                        </a>
                      )}
                      <span className="ml-auto px-2 py-1 text-xs font-medium rounded-full
                        {project.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                         project.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                         'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200'}
                      ">
                        {project.status === 'completed' ? 'Terminé' :
                         project.status === 'in-progress' ? 'En cours' : 'Planifié'}
                      </span>
                    </div>
                  </div>
                </Card>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}