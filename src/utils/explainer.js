
function explainCode(code, language) {
    if (!code.trim()) {
      return 'Please enter some code before asking for an explanation.'
    }
  
    const lines = code.split('\n')
    const explanation = []
  
    explanation.push(`Language: ${language}`)
    explanation.push(`Total lines: ${lines.length}`)
    explanation.push('')
    explanation.push('Code Explanation:')
  
    if (code.includes('#include')) {
      explanation.push('- Includes a header file to access additional functionality.')
    }
  
    if (code.includes('using namespace std')) {
      explanation.push('- Uses the standard C++ namespace.')
    }
  
    if (code.includes('int main')) {
      explanation.push('- Defines the main function, where the C++ program starts execution.')
    }
  
    if (code.includes('console.log')) {
      explanation.push('- Uses console.log() to display output.')
    }
  
    if (code.includes('print(')) {
      explanation.push('- Uses print() to display output.')
    }
  
    if (code.includes('for ' ) || code.includes('for(')) {
      explanation.push('- Contains a for loop, which repeats instructions.')
    }
  
    if (code.includes('while ' ) || code.includes('while(')) {
      explanation.push('- Contains a while loop, which repeats while a condition is true.')
    }
  
    if (code.includes('if')) {
      explanation.push('- Contains an if condition to make decisions.')
    }
  
    if (code.includes('return')) {
      explanation.push('- Uses return to send a value back or end a function.')
    }
  
    if (explanation.length === 5) {
      explanation.push('- Contains code statements that can be examined further.')
    }
  
    explanation.push('')
    explanation.push('Note: This is a basic rule-based explanation. AI-powered explanations will be added later.')
  
    return explanation.join('\n')
  }
  
  export { explainCode }
  