
function checkMissingSemicolon(code, language) {
    const lines = code.split('\n')
    const errors = []
  
    const rules = {
      'C++': [
        'int ', 'float ', 'double ', 'char ',
        'string ', 'bool ', 'cout ', 'return ',
        'cin ', 'long ', 'short ', 'auto '
      ],
      Java: [
        'int ', 'float ', 'double ', 'char ',
        'String ', 'boolean ', 'long ', 'return ',
        'System.out.', 'System.out.print'
      ],
      JavaScript: [
        'const ', 'let ', 'var ', 'return ',
        'console.log(', 'console.error('
      ]
    }
  
    if (language === 'Python') {
      return errors
    }
  
    const keywords = rules[language] || []
  
    lines.forEach((line, index) => {
      const trimmedLine = line.trim()
  
      if (!trimmedLine) return
  
      // Ignore comments and preprocessor directives
      if (
        trimmedLine.startsWith('//') ||
        trimmedLine.startsWith('#') ||
        trimmedLine.startsWith('/*') ||
        trimmedLine.startsWith('*')
      ) {
        return
      }
  
      const isStatement = keywords.some(keyword =>
        trimmedLine.startsWith(keyword)
      )
  
      if (
        isStatement &&
        !trimmedLine.endsWith(';') &&
        !trimmedLine.endsWith('{') &&
        !trimmedLine.endsWith('}')
      ) {
        errors.push({
          line: index + 1,
          message: 'Possible missing semicolon',
          suggestion: 'Check whether this statement needs a semicolon (;)'
        })
      }
    })
  
    return errors
  }
  
  export { checkMissingSemicolon }
  