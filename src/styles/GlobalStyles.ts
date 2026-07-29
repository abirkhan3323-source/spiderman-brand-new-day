import { createGlobalStyle } from 'styled-components';

export default createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  html, body, #root {
    width: 100%;
    background: var(--black);
    overflow-x: hidden;
  }

  *, button, input {
    border: 0;
    background: none;
    font-family: 'Inter', sans-serif;
  }

  img, svg {
    display: block;
    width: 100%;
  }

  a {
    text-decoration: none;
    color: var(--white);
  }

  p {
    font-size: 16px;
    color: var(--gray-2);
    letter-spacing: 0.5px;
    line-height: 160%;
  }

  h1, h2, h3 {
    font-family: 'Bebas Neue', sans-serif;
    letter-spacing: 2px;
  }

  :root {
    --black: #000000;
    --black-light: #0D0D0D;
    --dark: #111111;
    --dark-light: #1A1A1A;

    --red: #EA1D22;
    --red-dark: #B31317;
    --red-light: #F02A2F;

    --white: #FFFFFF;
    --white-dark: #E5E5E5;
    --white-light: #FAFAFA;

    --gray-1: #B5B6B8;
    --gray-2: #959698;
    --gray-3: #6B6B6D;

    --blue-dark: #0A0C10;
    --blue: #14181F;
    --blue-light: #272A31;
  }

  ::-webkit-scrollbar {
    width: 6px;
  }
  ::-webkit-scrollbar-track {
    background: var(--black);
  }
  ::-webkit-scrollbar-thumb {
    background: var(--red);
    border-radius: 3px;
  }
`;
