
import Editor from '@monaco-editor/react'

function CodeEditor({ code, setCode, language }) {
  const languageMap = {
    'C++': 'cpp',
    Python: 'python',
    Java: 'java',
    JavaScript: 'javascript'
  }

  return (
    <div className="code-editor">
      <Editor
        height="360px"
        language={languageMap[language]}
        theme="vs-dark"
        value={code}
        onChange={(value) => setCode(value || '')}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          automaticLayout: true,
          scrollBeyondLastLine: false,
          wordWrap: 'on',
          tabSize: 2,
          padding: { top: 16 }
        }}
      />
    </div>
  )
}

export default CodeEditor
