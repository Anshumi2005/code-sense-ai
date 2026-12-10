function Analysis({ analysis }) {
    return (
      <section className="output">
        <h2>AI Analysis</h2>
  
        <p style={{ whiteSpace: 'pre-line' }}>
          {analysis}
        </p>
      </section>
    )
  }
  
  export default Analysis