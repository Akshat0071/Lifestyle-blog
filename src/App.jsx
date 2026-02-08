import { Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Categories from './components/Categories/Categories';
import Articles from './components/Articles/Articles';
import PopularArticles from './components/PopularArticles/PopularArticles';
import Philosophy from './components/Philosophy/Philosophy';
import Subscribe from './components/Subscribe/Subscribe';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <About />
              <Categories />
              <Articles />
              <PopularArticles />
              <Philosophy />
              <Subscribe />
            </>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
