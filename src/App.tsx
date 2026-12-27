import { About } from './components/About'
import { BlueprintFrame } from './components/BlueprintFrame'
import { CustomCursor } from './components/CustomCursor'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { useActiveSection } from './hooks/useActiveSection'
import { useTheme } from './hooks/useTheme'

const sectionIds = ['hero', 'about', 'experience', 'projects', 'skills', 'education', 'contact']

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const activeId = useActiveSection(sectionIds)

  return (
    <div className="site-shell text-ink dark:text-[#eef2f5]">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <CustomCursor />
      <BlueprintFrame>
        <Navbar activeId={activeId} theme={theme} onToggleTheme={toggleTheme} />
        <main id="main">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </BlueprintFrame>
    </div>
  )
}
