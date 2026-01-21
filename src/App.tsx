import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import Navbar from "./widgets/navbar";
import Hero from "./widgets/hero";
import Cocktails from "./widgets/cocktails";
import About from "./widgets/about";
import Art from "./widgets/art";
import Menu from "./widgets/menu";
import Contact from "./widgets/contant";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Cocktails />
      <About />
      <Art />
      <Menu />
      <Contact />
    </main>
  );
}
