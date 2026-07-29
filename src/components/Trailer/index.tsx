import { useState } from 'react';
import {
  Section,
  Container,
  Label,
  Title,
  VideoWrapper,
  PlayButton,
  ModalOverlay,
  ModalContent,
  CloseButton,
} from './styles';

const TRAILER_ID = 'owfWVJoxXR4'; // Spider-Man: Brand New Day Official Trailer

export default function Trailer() {
  const [open, setOpen] = useState(false);

  return (
    <Section id="trailer">
      <Container>
        <Label>Tráiler Oficial</Label>
        <Title>
          Mira el <span>Tráiler</span>
        </Title>

        <VideoWrapper onClick={() => setOpen(true)}>
          <img
            src="https://images.unsplash.com/photo-1534809029402-475627488656?w=1000"
            alt="Tráiler Spider-Man: Brand New Day"
            loading="lazy"
          />
          <PlayButton>
            <div className="play-circle">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </PlayButton>
        </VideoWrapper>
      </Container>

      <ModalOverlay $open={open} onClick={() => setOpen(false)}>
        <ModalContent onClick={(e) => e.stopPropagation()}>
          <CloseButton onClick={() => setOpen(false)}>✕</CloseButton>
          {open && (
            <iframe
              src={`https://www.youtube.com/embed/${TRAILER_ID}?autoplay=1&start=25`}
              title="Spider-Man: Brand New Day — Tráiler Oficial"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </ModalContent>
      </ModalOverlay>
    </Section>
  );
}
