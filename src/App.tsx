import { useEffect, useState } from 'react';
import GlobalStyles from './styles/GlobalStyles';
import Loading from './components/Loading';
import Header from './components/Header';
import Hero from './components/Hero';
import Synopsis from './components/Synopsis';
import Trailer from './components/Trailer';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <GlobalStyles />
      {isLoading && <Loading />}
      <Header />
      <Hero />
      <Synopsis />
      <Trailer />
      <Gallery />
      <Footer />
    </>
  );
}

export default App;
