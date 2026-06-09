import { tokens } from '@sorenson-ast/aura-primitives'
import searchIcon from '@sorenson-ast/aura-icons/search.svg'
import { AuraProvider, Button } from '@sorenson-ast/aura-web-react'
import './App.css'

type ThemeName = 'light' | 'dark'

const themes: ThemeName[] = ['light', 'dark']

function ThemeBlock({ theme }: Readonly<{ theme: ThemeName }>) {
  const tokenValue = tokens[theme].content.onSurface.high

  return (
    <AuraProvider className="theme-card" theme={theme}>
      <section className="theme-content">
        <p className="eyebrow">AuraProvider theme="{theme}"</p>
        <h2>{theme === 'light' ? 'Light theme' : 'Dark theme'}</h2>

        <div className="button-row">
          <Button iconSrc={searchIcon} variant="primary">
            Primary
          </Button>
          <Button variant="secondary">Secondary</Button>
        </div>

        <img className="search-icon" src={searchIcon} alt="Search icon" />

        <p className="token">
          tokens.{theme}.content.onSurface.high = <code>{tokenValue}</code>
        </p>
      </section>
    </AuraProvider>
  )
}

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <p className="eyebrow">Aura Design System</p>
        <h1>GitHub Packages playground</h1>
        <p>
          Testando AuraProvider, Button, tokens de primitives e SVG de icons.
        </p>
      </header>

      <div className="theme-grid">
        {themes.map((theme) => (
          <ThemeBlock key={theme} theme={theme} />
        ))}
      </div>
    </main>
  )
}

export default App
