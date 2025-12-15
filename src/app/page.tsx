
import About from "./_component/About/About";
import Contact from "./_component/ContactUS/ContactUS";
import Hero from "./_component/Hero/Hero";
import Navbar from "./_component/Navbar/Navbar";
import Projects from "./_component/Projects/Projects";
import Skills from "./_component/Skills/Skills";





export default function Home() {
  // const [mode, setMode] = useState('dark');
  return <>


      <Navbar/>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />



  </>
}
