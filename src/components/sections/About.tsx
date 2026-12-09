import { personalInfo } from '../../data/portfolio';

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <header className="text-center mb-12">
            <h2 id="about-title" className="section-title mb-4">
              À propos
            </h2>
            <p className="text-[var(--text-muted)] text-lg">
              Identité et démarche professionnelle
            </p>
          </header>

          <div className="prose prose-[var(--text)] max-w-none">
            <div className="space-y-6 text-[var(--text-muted)] leading-relaxed">
              <p>
                Je m'appelle <strong className="text-[var(--text)]">{personalInfo.name}</strong>.
                Je suis un développeur en construction de parcours professionnel, passionné par la création
                de solutions numériques élégantes, performantes et accessibles.
              </p>

              <p>
                Mon approche du développement se veut <strong className="text-[var(--text)]">rigoureuse</strong> et
                <strong className="text-[var(--text)]">pragmatique</strong> : écrire du code propre, maintenable et bien testé,
                tout en portant une attention particulière à l'expérience utilisateur et aux performances.
              </p>

              <p>
                Ce portfolio reflète ma démarche : <strong className="text-[var(--text)]">minimaliste, honnête et évolutif</strong>.
                Il ne contient que des informations vérifiables et sera enrichi progressivement
                au fil de mes projets et de mon apprentissage continu.
              </p>

              <div className="pt-4 border-t border-[var(--border)]">
                <h3 className="text-lg font-medium text-[var(--text)] mb-3">Ce que je développe</h3>
                <ul className="space-y-2 list-disc list-inside text-[var(--text-muted)]">
                  <li>Applications web modernes avec React et TypeScript</li>
                  <li>Interfaces utilisateur accessibles et responsives</li>
                  <li>Architectures frontend maintenables et scalables</li>
                  <li>Outils et bibliothèques pour améliorer l'expérience développeur</li>
                </ul>
              </div>

              <div className="pt-4 border-t border-[var(--border)]">
                <h3 className="text-lg font-medium text-[var(--text)] mb-3">En cours d'apprentissage</h3>
                <ul className="space-y-2 list-disc list-inside text-[var(--text-muted)]">
                  <li>Patterns d'architecture avancés (Clean Architecture, DDD)</li>
                  <li>Optimisation des performances web (Core Web Vitals)</li>
                  <li>Tests automatisés (unitaires, intégration, E2E)</li>
                  <li>DevOps et CI/CD pour le déploiement continu</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}