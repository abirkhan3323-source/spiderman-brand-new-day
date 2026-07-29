import styled from 'styled-components';

export const Nav = styled.nav<{ $scrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  padding: 20px 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: all 0.4s ease;
  background: ${({ $scrolled }) =>
    $scrolled ? 'rgba(0, 0, 0, 0.95)' : 'transparent'};
  backdrop-filter: ${({ $scrolled }) =>
    $scrolled ? 'blur(20px)' : 'none'};

  @media (max-width: 768px) {
    padding: 16px 24px;
  }
`;

export const Logo = styled.a`
  font-family: 'Bebas Neue', sans-serif;
  font-size: 28px;
  letter-spacing: 3px;
  color: var(--white);
  display: flex;
  align-items: center;
  gap: 10px;

  span {
    color: var(--red);
  }

  @media (max-width: 768px) {
    font-size: 22px;
  }
`;

export const NavLinks = styled.ul`
  display: flex;
  align-items: center;
  gap: 40px;
  list-style: none;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const NavLink = styled.li`
  a {
    color: var(--gray-1);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    transition: color 0.3s ease;
    position: relative;

    &::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 0;
      height: 2px;
      background: var(--red);
      transition: width 0.3s ease;
    }

    &:hover {
      color: var(--white);
      &::after { width: 100%; }
    }
  }
`;

export const TicketsButton = styled.a`
  padding: 10px 28px;
  background: var(--red);
  color: var(--white);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  border-radius: 2px;
  transition: all 0.3s ease;
  transform: skewX(-10deg);

  span {
    display: block;
    transform: skewX(10deg);
  }

  &:hover {
    background: var(--red-light);
    box-shadow: 0 0 30px rgba(234, 29, 34, 0.4);
  }
`;
