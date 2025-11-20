import { useState } from "react";
import {
  AboutSection,
  Footer,
  Header,
  HeroSection,
  MobileNavigation,
  MoreSection,
} from "./layouts";
import GlobalStyle from "./styles/GlobalStyles";

function App() {
  const [isMenuActive, setIsMenuActive] = useState(false);
  return (
    <>
      <GlobalStyle />
      <MobileNavigation isMenuActive={isMenuActive} />
      <Header setIsMenuActive={setIsMenuActive} isMenuActive={isMenuActive} />
      <HeroSection />
      <AboutSection />
      <MoreSection />
      <Footer />
    </>
  );
}

export default App;
