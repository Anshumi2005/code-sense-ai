
import { useState } from 'react'
import './App.css'
import { checkMissingSemicolon } from './utils/debugger.js'
import { explainCode } from './utils/explainer.js'
import { optimizeCode } from './utils/optimizer.js'
import CodeEditor from './components/codeEditor.jsx'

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

  if (language !== 'C++') {
    setAnalysis(
      `The current debugger only supports C++.\n\nSelected language: ${language}\n\nPlease select C++ to use this debugger.`
    )
    return
  }

  const errors = checkMissingSemicolon(code, language)
  const totalLines = code.split('\n').length

  if (errors.length > 0) {
    const formattedErrors = errors
      .map((error, index) =>
        `Error ${index + 1}\nLine: ${error.line}\nIssue: ${error.message}\nFix: ${error.suggestion}`
      )
      .join('\n\n')

    setAnalysis(
      `Potential issues found:\n\n${formattedErrors}\n\nTotal issues: ${errors.length}`
    )
  } else {
    setAnalysis(
      `No missing semicolons detected!\n\nLanguage: ${language}\nTotal lines: ${totalLines}`
    )
  }
}


  function handleExplain() {
    setAnalysis(explainCode(code, language))
  }

  function handleOptimize() {
    setAnalysis(optimizeCode(code, language))
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>⚡ CodeSense AI</h2>

        <nav>
          <p className="active">Dashboard</p>
          <p>Code Debugger</p>
          <p>Code Explainer</p>
          <p>Code Optimizer</p>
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

          <CodeEditor
            code={code}
            setCode={setCode}
            language={language}
          />

          <div className="actions">
            <button onClick={handleDebug}>
              Debug Code
            </button>

            <button className="secondary" onClick={handleExplain}>
              Explain Code
            </button>

            <button className="secondary" onClick={handleOptimize}>
              Optimize Code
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
