
import CodeEditor from './codeEditor.jsx'

function Workspace({
  language,
  setLanguage,
  code,
  setCode,
  onDebug,
  onExplain,
  onOptimize
}) {
  return (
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
        <button onClick={onDebug}>
          Debug Code
        </button>

        <button className="secondary" onClick={onExplain}>
          Explain Code
        </button>

        <button className="secondary" onClick={onOptimize}>
          Optimize Code
        </button>
      </div>
    </section>
  )
}

export default Workspace
