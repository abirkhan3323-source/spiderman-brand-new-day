import { Section, Grid, Label, Title, Text, InfoGrid, InfoItem, ImageWrapper } from './styles';

export default function Synopsis() {
  return (
    <Section id="synopsis">
      <Grid>
        <div>
          <Label>Sinopsis</Label>
          <Title>
            Una <span>Nueva Era</span> Comienza
          </Title>
          <Text>
            Tras el gran éxito global de Spider-Man: No Way Home, Spider-Man: Brand New Day
            marca una etapa completamente nueva en la vida de Peter Parker. Cuatro años después
            de que el mundo olvidara su identidad, Peter vive solo en Nueva York, compaginando
            sus estudios universitarios con su lucha anónima contra el crimen.
          </Text>
          <Text>
            Pero cuando una misteriosa amenaza emerge de las sombras y su cuerpo comienza a
            experimentar una extraña evolución, Peter deberá descubrir qué significa ser
            Spider-Man en un mundo que no sabe quién es.
          </Text>
          <InfoGrid>
            <InfoItem>
              <h4>Director</h4>
              <p>Destin Daniel Cretton</p>
            </InfoItem>
            <InfoItem>
              <h4>Guión</h4>
              <p>Destin Daniel Cretton</p>
            </InfoItem>
            <InfoItem>
              <h4>Reparto</h4>
              <p>Tom Holland, Zendaya, Sadie Sink</p>
            </InfoItem>
            <InfoItem>
              <h4>Estreno</h4>
              <p>29 de Julio, 2026</p>
            </InfoItem>
          </InfoGrid>
        </div>
        <ImageWrapper>
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600"
            alt="Spider-Man sobre la ciudad"
            loading="lazy"
          />
        </ImageWrapper>
      </Grid>
    </Section>
  );
}
