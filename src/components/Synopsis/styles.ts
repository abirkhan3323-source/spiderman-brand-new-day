import styled from 'styled-components';

export const Section = styled.section`
  position: relative;
  width: 100%;
  padding: 140px 60px;
  background: var(--dark);
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 80px 24px;
  }
`;

export const Grid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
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
  margin-bottom: 30px;
  letter-spacing: 2px;

  span { color: var(--red); }
`;

export const Text = styled.p`
  color: var(--gray-1);
  font-size: 15px;
  line-height: 180%;
  margin-bottom: 30px;
`;

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: 40px;
  padding-top: 40px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
`;

export const InfoItem = styled.div`
  h4 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 18px;
    letter-spacing: 2px;
    color: var(--white);
    margin-bottom: 6px;
  }
  p {
    font-size: 13px;
    color: var(--gray-2);
  }
`;

export const ImageWrapper = styled.div`
  position: relative;

  img {
    border-radius: 4px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  }

  &::after {
    content: '';
    position: absolute;
    top: 16px;
    left: 16px;
    width: 100%;
    height: 100%;
    border: 2px solid var(--red);
    border-radius: 4px;
    z-index: -1;
    opacity: 0.3;
  }
`;
