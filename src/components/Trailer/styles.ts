import styled from 'styled-components';

export const Section = styled.section`
  position: relative;
  width: 100%;
  padding: 140px 60px;
  background: var(--black);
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
  max-width: 1000px;
  margin: 0 auto;
  text-align: center;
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
  margin-bottom: 60px;
  letter-spacing: 2px;

  span { color: var(--red); }
`;

export const VideoWrapper = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 4px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }

  &:hover img {
    transform: scale(1.05);
  }
`;

export const PlayButton = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  transition: all 0.3s ease;

  .play-circle {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    border: 3px solid var(--white);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    background: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(10px);

    svg {
      width: 32px;
      height: 32px;
      color: var(--white);
      margin-left: 4px;
    }

    &:hover {
      background: var(--red);
      border-color: var(--red);
      transform: scale(1.1);
      box-shadow: 0 0 40px rgba(234, 29, 34, 0.5);
    }
  }
`;

export const ModalOverlay = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 10000;
  background: rgba(0, 0, 0, 0.95);
  display: ${({ $open }) => ($open ? 'flex' : 'none')};
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
`;

export const ModalContent = styled.div`
  position: relative;
  width: 90%;
  max-width: 1000px;
  aspect-ratio: 16 / 9;

  iframe {
    width: 100%;
    height: 100%;
    border-radius: 4px;
    border: none;
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  top: -50px;
  right: 0;
  color: var(--white);
  font-size: 28px;
  cursor: pointer;
  transition: color 0.3s ease;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: var(--red);
  }
`;
