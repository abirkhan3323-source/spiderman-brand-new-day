import styled from 'styled-components';

export const FooterWrapper = styled.footer`
  position: relative;
  width: 100%;
  padding: 80px 60px 40px;
  background: var(--black);
  border-top: 1px solid rgba(255, 255, 255, 0.06);

  @media (max-width: 768px) {
    padding: 60px 24px 30px;
  }
`;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

export const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 60px;
  padding-bottom: 40px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 30px;
    text-align: center;
  }
`;

export const Brand = styled.div`
  h3 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 32px;
    letter-spacing: 3px;
    color: var(--white);

    span { color: var(--red); }
  }

  p {
    font-size: 12px;
    color: var(--gray-2);
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-top: 4px;
  }
`;

export const SocialLinks = styled.div`
  display: flex;
  gap: 30px;

  a {
    color: var(--gray-2);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    transition: color 0.3s ease;

    &:hover {
      color: var(--red);
    }
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
  }
`;

export const Bottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  p {
    font-size: 12px;
    color: var(--gray-3);
    letter-spacing: 1px;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }
`;

export const MarvelLogo = styled.div`
  font-family: 'Bebas Neue', sans-serif;
  font-size: 20px;
  letter-spacing: 4px;
  color: var(--red);
`;
