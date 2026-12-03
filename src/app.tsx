import Hero from '../src/views/Hero/Hero.js'
import Contact from '../src/views/Contact/Contact.js';
import Experience from '../src/views/Experience/Experience.js';
import Navbar from './components/Navbar/Web/navbar.js'
import Projects from './views/Projects/Projects.js';
import Skills from './views/Skills/Skills.js';
import MobileNav from './components/Navbar/Mobile/MobileNav.js';
import Services from './views/Services/Services.js';
import Leadership from './views/Leadership/Leadership.js';

export default function App() {
    return (
        <main>
            <Navbar />
            <MobileNav/>

            {/* Hero Section*/}
            <Hero />

            {/* Services Section */}
            <Services />

            {/* Projects Section */}
            <Projects />

            {/* Experience Section */}
            <Experience />

            {/* Leadership & Honors Section */}
            <Leadership />

            {/* Skills Section */}
            <Skills />

            {/* Contact Me*/}
            <Contact />
        </main>
    )
}