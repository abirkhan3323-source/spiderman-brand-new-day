import styled from 'styled-components';

export const Section = styled.section`
  position: relative;
  width: 100%;
  padding: 140px 60px;
  background: var(--dark);
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 60%;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(234, 29, 34, 0.3), transparent);
  }

  @media (max-width: 768px) {
    padding: 80px 24px;
  }
`;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 60px;
`;

export const Label = styled.p`
  font-size: 12px;
  letter-spacing: 6px;
  text-transform: uppercase;
  color: var(--red);
  margin-bottom: 20px;
  font-weight: 600;
`;

export const Title = styled.h2`
  font-size: clamp(36px, 5vw, 64px);
  font-family: 'Bebas Neue', sans-serif;
  color: var(--white);
  line-height: 1;
  letter-spacing: 2px;

  span { color: var(--red); }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.div`
  position: relative;
  border-radius: 4px;
  overflow: hidden;
  cursor: pointer;
  aspect-ratio: 3 / 4;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }

  &:hover img {
    transform: scale(1.1);
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, transparent 50%);
    transition: opacity 0.3s ease;
  }

  &:hover::after {
    opacity: 0.5;
  }
`;

export const CardLabel = styled.div`
  position: absolute;
  bottom: 20px;
  left: 20px;
  z-index: 2;

  h4 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 24px;
    color: var(--white);
    letter-spacing: 2px;
  }

  p {
    font-size: 12px;
    color: var(--gray-1);
    letter-spacing: 1px;
  }
`;

export const LightboxOverlay = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 10000;
  background: rgba(0, 0, 0, 0.96);
  display: ${({ $open }) => ($open ? 'flex' : 'none')};
  align-items: center;
  justify-content: center;
  cursor: pointer;
  backdrop-filter: blur(20px);
`;

export const LightboxImage = styled.img`
  max-width: 90vw;
  max-height: 90vh;
  border-radius: 4px;
  box-shadow: 0 20px 80px rgba(0, 0, 0, 0.8);
`;
