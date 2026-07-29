import styled, { keyframes } from 'styled-components';

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.95); }
`;

const logoSpin = keyframes`
  0% { transform: rotate(0deg); opacity: 0; }
  50% { opacity: 1; }
  100% { transform: rotate(360deg); opacity: 0; }
`;

const fadeOut = keyframes`
  0% { opacity: 1; }
  100% { opacity: 0; visibility: hidden; }
`;

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: var(--black);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  animation: ${fadeOut} 0.6s ease-out 2s forwards;
`;

export const SpiderEmblem = styled.div`
  width: 80px;
  height: 80px;
  position: relative;
  margin-bottom: 40px;

  svg {
    width: 100%;
    height: 100%;
    animation: ${logoSpin} 1.5s ease-in-out infinite;
  }
`;

export const LoadingBar = styled.div`
  width: 200px;
  height: 2px;
  background: var(--dark-light);
  border-radius: 2px;
  overflow: hidden;

  &::after {
    content: '';
    display: block;
    width: 40%;
    height: 100%;
    background: var(--red);
    border-radius: 2px;
    animation: ${pulse} 0.8s ease-in-out infinite;
  }
`;

export const LoadingText = styled.p`
  margin-top: 20px;
  color: var(--gray-2);
  font-size: 12px;
  letter-spacing: 4px;
  text-transform: uppercase;
`;
