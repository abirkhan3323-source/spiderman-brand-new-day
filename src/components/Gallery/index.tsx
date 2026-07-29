import { useState } from 'react';
import {
  Section,
  Container,
  Header,
  Label,
  Title,
  Grid,
  Card,
  CardLabel,
  LightboxOverlay,
  LightboxImage,
} from './styles';

const IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500',
    alt: 'Spider-Man salta entre rascacielos al atardecer',
    label: 'Al Atardecer',
    sub: 'Nueva York',
  },
  {
    src: 'https://images.unsplash.com/photo-1534809029402-475627488656?w=500',
    alt: 'Primer plano de la máscara de Spider-Man',
    label: 'La Máscara',
    sub: 'Primer Plano',
  },
  {
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500',
    alt: 'Spider-Man se lanza entre rascacielos',
    label: 'En Acción',
    sub: 'Manhattan',
  },
];

export default function Gallery() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <Section id="gallery">
      <Container>
        <Header>
          <Label>Galería</Label>
          <Title>
            Imágenes <span>Exclusivas</span>
          </Title>
        </Header>

        <Grid>
          {IMAGES.map((img) => (
            <Card key={img.src} onClick={() => setSelected(img.src)}>
              <img src={img.src} alt={img.alt} loading="lazy" />
              <CardLabel>
                <h4>{img.label}</h4>
                <p>{img.sub}</p>
              </CardLabel>
            </Card>
          ))}
        </Grid>
      </Container>

      <LightboxOverlay $open={!!selected} onClick={() => setSelected(null)}>
        {selected && <LightboxImage src={selected} alt="Galería Spider-Man" />}
      </LightboxOverlay>
    </Section>
  );
}
