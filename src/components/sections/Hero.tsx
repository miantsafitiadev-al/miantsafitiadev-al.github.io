import { personalInfo } from '../../data/portfolio';
import { Button } from '../ui/Button';

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="section min-h-screen flex items-center pt-32 lg:pt-40" aria-labelledby="hero-title">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <div className="animate-fade-in">
            <p className="text-[var(--text-muted)] text-lg mb-6 font-medium">
              Bonjour, je suis
            </p>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight text-[var(--text)] leading-tight mb-6 text-balance">
              {personalInfo.name}
            </h1>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <p className="text-lg sm:text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-10 leading-relaxed text-balance">
              {personalInfo.tagline}
            </p>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                onClick={() => scrollToSection('#projects')}
                className="w-full sm:w-auto"
              >
                Découvrir mes projets
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => window.open(personalInfo.githubUrl, '_blank', 'noopener,noreferrer')}
                className="w-full sm:w-auto"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                Voir mon GitHub
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}