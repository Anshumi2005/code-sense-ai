
import { useState } from 'react'
import './App.css'
import { checkMissingSemicolon } from './utils/debugger.js'
import { explainCode } from './utils/explainer.js'
import { optimizeCode } from './utils/optimizer.js'
import Sidebar from './components/Sidebar.jsx'
import Header from './components/Header.jsx'
import Workspace from './components/Workspace.jsx'
import Analysis from './components/Analysis.jsx'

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
      <Sidebar />

      <main className="main-content">

      <Header />

        <section className="welcome-card">
          <h2>Code smarter. Debug faster.</h2>
          <p>
            Understand your code, find bugs and improve
            your programming skills with AI.
          </p>
        </section>

        <Workspace
            language={language}
            setLanguage={setLanguage}
            code={code}
            setCode={setCode}
            onDebug={handleDebug}
            onExplain={handleExplain}
            onOptimize={handleOptimize}
        />
          <Analysis analysis={analysis} />
      </main>
    </div>
  )
}

export default App
