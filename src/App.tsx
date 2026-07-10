import { tokens } from '@sorenson-ast/atlas-primitives'
import searchIcon from '@sorenson-ast/atlas-icons/search.svg'
import { AtlasProvider, Button, type ThemeName } from '@sorenson-ast/atlas-web-react'
import './App.css'

const themes: ThemeName[] = ['light', 'dark']

function ThemeBlock({ theme }: Readonly<{ theme: ThemeName }>) {
  const tokenValue = tokens[theme].content.onSurface.high

  return (
    <AtlasProvider className="theme-card" theme={theme}>
      <section className="theme-content">
        <p className="eyebrow">AtlasProvider theme="{theme}"</p>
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
    </AtlasProvider>
  )
}

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <p className="eyebrow">Atlas Design System</p>
        <h1>GitHub Packages playground</h1>
        <p>
          Testando AtlasProvider, Button, tokens de primitives e SVG de icons.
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
