import {
  Section,
  BackgroundGradient,
  SpiderBackground,
  Content,
  MarvelLabel,
  Title,
  Subtitle,
  Actions,
  PrimaryButton,
  SecondaryButton,
  Divider,
  Particles,
  ScrollIndicator,
} from './styles';

const particlePositions = Array.from({ length: 30 }, () => ({
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  delay: `${Math.random() * 4}s`,
  size: `${Math.random() * 3 + 1}px`,
}));

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

export default function Hero() {
  return (
    <Section id="hero">
      <BackgroundGradient />

      <Particles>
        {particlePositions.map((p, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              width: p.size,
              height: p.size,
            }}
          />
        ))}
      </Particles>

      <SpiderBackground>
        <img
          src="https://images.unsplash.com/photo-1635805737707-575885ab0820?w=800"
          alt="Spider-Man"
          loading="eager"
        />
      </SpiderBackground>

      <Content>
        <MarvelLabel>Marvel Studios</MarvelLabel>
        <Divider />
        <Title>
          <span className="line-1">Brand New</span>
          <span className="line-2" style={{ display: 'block', color: 'var(--white)' }}>
            Day
          </span>
        </Title>
        <Subtitle>
          Una nueva era comienza. Cuatro años después de No Way Home, Peter Parker
          se enfrenta a su mayor desafío. 29 de julio, solo en cines.
        </Subtitle>
        <Actions>
          <PrimaryButton href="https://www.sonypictures.es/" target="_blank" rel="noopener noreferrer">
            <span>Reservar Entradas</span>
          </PrimaryButton>
          <SecondaryButton href="#trailer">
            <span>Ver Tráiler</span>
            <PlayIcon />
          </SecondaryButton>
        </Actions>
      </Content>

      <ScrollIndicator>
        <div className="mouse" />
        <span>Scroll</span>
      </ScrollIndicator>
    </Section>
  );
}
