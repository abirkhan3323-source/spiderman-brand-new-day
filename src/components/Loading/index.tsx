import { Overlay, SpiderEmblem, LoadingBar, LoadingText } from './styles';

const SpiderLogo = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 5L55 20H70L58 30L63 45L50 35L37 45L42 30L30 20H45L50 5Z" fill="#EA1D22" />
    <path d="M35 35L25 50L35 65L20 80L20 65L10 50L20 35L20 20L35 35Z" fill="#EA1D22" opacity="0.8" />
    <path d="M65 35L75 50L65 65L80 80L80 65L90 50L80 35L80 20L65 35Z" fill="#EA1D22" opacity="0.8" />
    <path d="M45 50L35 65L40 85L50 75L60 85L65 65L55 50" fill="#EA1D22" opacity="0.6" />
    <circle cx="50" cy="50" r="45" stroke="#EA1D22" strokeWidth="2" fill="none" />
  </svg>
);

export default function Loading() {
  return (
    <Overlay>
      <SpiderEmblem>
        <SpiderLogo />
      </SpiderEmblem>
      <LoadingBar />
      <LoadingText>Marvel Studios</LoadingText>
    </Overlay>
  );
}
