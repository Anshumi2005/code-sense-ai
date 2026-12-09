
function optimizeCode(code, language) {
    if (!code.trim()) {
      return 'Please enter some code before optimization.'
    }
  
    const suggestions = []
  
    const lines = code.split('\n')
    const totalLines = lines.length
  
    // Detect repeated console output
    if (
      language === 'JavaScript' &&
      (code.match(/console\.log/g) || []).length > 3
    ) {
      suggestions.push({
        issue: 'Multiple console.log statements detected.',
        improvement: 'Consider grouping related output or using a helper function.',
        benefit: 'Makes the code cleaner and easier to maintain.'
      })
    }
  
    // Detect repeated print statements
    if (
      language === 'Python' &&
      (code.match(/\bprint\s*\(/g) || []).length > 3
    ) {
      suggestions.push({
        issue: 'Multiple print statements detected.',
        improvement: 'Consider using a helper function for repeated output.',
        benefit: 'Reduces code duplication.'
      })
    }
  
    // Detect nested loops
    if ((code.match(/\bfor\s*\(/g) || []).length >= 2) {
      suggestions.push({
        issue: 'Multiple for loops detected.',
        improvement: 'Check whether nested or repeated loops can be simplified.',
        benefit: 'May reduce execution time if unnecessary iterations are removed.'
      })
    }
  
    // Detect long code
    if (totalLines > 50) {
      suggestions.push({
        issue: 'The code contains more than 50 lines.',
        improvement: 'Consider dividing the program into smaller functions.',
        benefit: 'Improves readability and maintainability.'
      })
    }
  
    if (suggestions.length === 0) {
      return `No obvious optimization patterns detected.\n\nLanguage: ${language}\nTotal lines: ${totalLines}\n\nYour code can still be improved through deeper algorithm and performance analysis.`
    }
  
    const result = suggestions.map((item, index) =>
      `Suggestion ${index + 1}\nIssue: ${item.issue}\nImprovement: ${item.improvement}\nBenefit: ${item.benefit}`
    )
  
    return `Code Optimization Suggestions\n\n${result.join('\n\n')}\n\nNote: These are basic rule-based suggestions, not a complete performance analysis.`
  }
  
  export { optimizeCode }
  