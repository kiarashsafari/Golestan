import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Products from "./components/Products/Products";
import Articles from "./components/Articles/Articles";
import Responsibility from "./components/Responsibility/Responsibility";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Articles />
        <Responsibility />
      </main>
      <Footer />
    </>
  );
};

export default App;
