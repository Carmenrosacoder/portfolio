import ResponsiveAppBar from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <ResponsiveAppBar />
        <main>
          <Hero />
          <Projects />
          <Skills />
          <Contact />
        </main>

        <footer className="py-8 px-4 border-t bg-muted/20">
          <div className="max-w-7xl mx-auto text-center text-muted-foreground">
            <p>&copy; 2025 Carmen Arias. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  )
}

export default App
