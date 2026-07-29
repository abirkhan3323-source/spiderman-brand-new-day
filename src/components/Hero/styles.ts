import styled, { keyframes } from 'styled-components';

const glitchText = keyframes`
  0%, 100% { text-shadow: none; }
  2% { text-shadow: 3px 0 var(--red); }
  4% { text-shadow: -3px 0 blue; }
  6% { text-shadow: none; }
`;

const webLine = keyframes`
  0% { width: 0; opacity: 0; }
  100% { width: 100%; opacity: 1; }
`;

const floatUp = keyframes`
  0% { opacity: 0; transform: translateY(40px); }
  100% { opacity: 1; transform: translateY(0); }
`;

const breathe = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const particleFade = keyframes`
  0% { opacity: 0; transform: translateY(0) scale(0); }
  50% { opacity: 0.6; }
  100% { opacity: 0; transform: translateY(-200px) scale(1.5); }
`;

export const Section = styled.section`
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 700px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--black);
`;

export const BackgroundGradient = styled.div`
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 20% 50%, rgba(234, 29, 34, 0.15) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 20%, rgba(20, 24, 31, 0.8) 0%, transparent 60%),
    radial-gradient(ellipse at 50% 100%, rgba(234, 29, 34, 0.1) 0%, transparent 40%);
  z-index: 1;
`;

export const SpiderBackground = styled.div`
  position: absolute;
  right: -10%;
  top: 50%;
  transform: translateY(-50%);
  width: 60%;
  max-width: 800px;
  z-index: 2;
  opacity: 0.85;
  animation: ${breathe} 6s ease-in-out infinite;

  img {
    width: 100%;
    filter: drop-shadow(0 0 60px rgba(234, 29, 34, 0.3));
  }

  @media (max-width: 768px) {
    right: -30%;
    width: 90%;
    opacity: 0.4;
  }
`;

export const Content = styled.div`
  position: relative;
  z-index: 10;
  max-width: 600px;
  padding: 0 60px;

  @media (max-width: 768px) {
    padding: 0 24px;
    text-align: center;
  }
`;

export const MarvelLabel = styled.p`
  font-size: 12px;
  letter-spacing: 6px;
  text-transform: uppercase;
  color: var(--red);
  margin-bottom: 20px;
  animation: ${floatUp} 0.8s ease-out 0.3s both;
  font-weight: 600;
`;

export const Title = styled.h1`
  font-size: clamp(48px, 8vw, 96px);
  font-family: 'Bebas Neue', sans-serif;
  line-height: 0.9;
  color: var(--white);
  margin-bottom: 12px;
  letter-spacing: 3px;

  span {
    display: block;
    color: var(--red);
    animation: ${glitchText} 4s infinite;
  }

  .line-1 { animation: ${floatUp} 0.8s ease-out 0.5s both; }
  .line-2 { animation: ${floatUp} 0.8s ease-out 0.7s both; }

  @media (max-width: 768px) {
    font-size: 56px;
  }
`;

export const Subtitle = styled.p`
  font-size: 18px;
  color: var(--gray-1);
  margin-bottom: 40px;
  max-width: 420px;
  animation: ${floatUp} 0.8s ease-out 0.9s both;

  @media (max-width: 768px) {
    margin: 0 auto 40px;
  }
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  animation: ${floatUp} 0.8s ease-out 1.1s both;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const PrimaryButton = styled.a`
  padding: 14px 40px;
  background: var(--red);
  color: var(--white);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  border-radius: 2px;
  transform: skewX(-10deg);
  transition: all 0.3s ease;

  span {
    display: block;
    transform: skewX(10deg);
  }

  &:hover {
    background: var(--red-light);
    box-shadow: 0 0 40px rgba(234, 29, 34, 0.5);
    transform: skewX(-10deg) translateY(-2px);
  }
`;

export const SecondaryButton = styled.a`
  padding: 14px 40px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  color: var(--white);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  border-radius: 2px;
  transform: skewX(-10deg);
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 10px;

  span {
    display: block;
    transform: skewX(10deg);
  }

  svg {
    width: 16px;
    height: 16px;
    transform: skewX(10deg);
  }

  &:hover {
    border-color: var(--white);
    background: rgba(255, 255, 255, 0.05);
  }
`;

export const Divider = styled.div`
  width: 80px;
  height: 3px;
  background: var(--red);
  margin-bottom: 30px;
  animation: ${webLine} 1s ease-out 0.4s both;
`;

export const Particles = styled.div`
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  overflow: hidden;

  .particle {
    position: absolute;
    width: 2px;
    height: 2px;
    background: var(--red);
    border-radius: 50%;
    animation: ${particleFade} 4s ease-in-out infinite;
  }
`;

export const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  span {
    font-size: 10px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--gray-3);
  }

  .mouse {
    width: 24px;
    height: 38px;
    border: 2px solid var(--gray-3);
    border-radius: 12px;
    position: relative;

    &::after {
      content: '';
      position: absolute;
      top: 6px;
      left: 50%;
      transform: translateX(-50%);
      width: 3px;
      height: 8px;
      background: var(--red);
      border-radius: 2px;
      animation: ${breathe} 1.5s ease-in-out infinite;
    }
  }
`;
