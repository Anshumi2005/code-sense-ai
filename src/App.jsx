
import { useState } from 'react'
import './App.css'

function App() {
  const [language, setLanguage] = useState('C++')
  const [code, setCode] = useState('')
  const [analysis, setAnalysis] = useState(
    'Your code analysis will appear here.'
  )
  function handleDebug() {
    if (!code.trim()) {
      setAnalysis('Please paste some code before debugging.')
      return
    }
  
    const lines = code.split('\n').length
  
    setAnalysis(
      `Code received successfully!
  Language: ${language}
  Total characters: ${code.length}
  Total lines: ${lines}
  
  Input validation passed. AI debugging will be added later.`
    )
  }
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>⚡ CodeSense AI</h2>

        <nav>
          <p className="active">Dashboard</p>
          <p>Code Debugger</p>
          <p>Code Explainer</p>
          <p>My Projects</p>
        </nav>

        <div className="sidebar-footer">
          Your AI coding companion
        </div>
      </aside>

      <main className="main-content">
        <header>
          <div>
            <h1>Welcome to CodeSense AI</h1>
            <p>Your intelligent coding assistant</p>
          </div>
          <span className="status">● System Ready</span>
        </header>

        <section className="welcome-card">
          <h2>Code smarter. Debug faster.</h2>
          <p>
            Understand your code, find bugs and improve
            your programming skills with AI.
          </p>
        </section>

        <section className="workspace">
          <div className="section-heading">
            <h2>Code Workspace</h2>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option>C++</option>
              <option>Python</option>
              <option>Java</option>
              <option>JavaScript</option>
            </select>
          </div>

          <textarea
            placeholder="Paste or write your code here..."
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />

          <div className="actions">
          <button onClick={handleDebug}>
              Debug Code
          </button>

            <button
              className="secondary"
              onClick={() => alert('Code Explainer coming soon!')}
            >
              Explain Code
            </button>
          </div>
        </section>

        <section className="output">
          <h2>AI Analysis</h2>
          <p style={{ whiteSpace: 'pre-line' }}>{analysis}</p>
        </section>
      </main>
    </div>
  )
}

export default App
