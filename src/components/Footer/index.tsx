import {
  FooterWrapper,
  Container,
  Top,
  Brand,
  SocialLinks,
  Bottom,
  MarvelLogo,
} from './styles';

export default function Footer() {
  return (
    <FooterWrapper>
      <Container>
        <Top>
          <Brand>
            <h3>
              SPIDER-MAN <span>BRAND NEW DAY</span>
            </h3>
            <p>29 de julio, solo en cines</p>
          </Brand>
          <SocialLinks>
            <a href="https://www.marvel.com/movies/spider-man-brand-new-day" target="_blank" rel="noopener noreferrer">
              Marvel
            </a>
            <a href="https://www.sonypictures.es/" target="_blank" rel="noopener noreferrer">
              Sony Pictures
            </a>
            <a href="https://www.youtube.com/@MarvelES" target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
          </SocialLinks>
        </Top>
        <Bottom>
          <MarvelLogo>MARVEL STUDIOS</MarvelLogo>
          <p>© 2026 Marvel Studios. Todos los derechos reservados.</p>
        </Bottom>
      </Container>
    </FooterWrapper>
  );
}
