import { Navbar } from "./component/layout/Navbar";
import { Hero } from "./component/sections/Hero";
import { About } from "./component/sections/About";
import { Contact } from "./component/sections/Contact";
import { Experience } from "./component/sections/Experience";
import { Projects } from "./component/sections/Projects";
import { Testimonials } from "./component/sections/Testimonials";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        {/* <Testimonials /> */}
        <Contact />
      </main>
    </div>
  );
}

export default App;
