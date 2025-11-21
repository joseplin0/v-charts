// http://eslint.org/docs/user-guide/configuring

module.exports = {
  root: true,
  // parser: '@babel/eslint-parser',
  parserOptions: {
    sourceType: 'module'
  },
  env: {
    browser: true
  },
  extends: 'standard',
  // plugins: [
  //   'html'
  // ],
  rules: {
    'no-mixed-operators': 'off'
  }
}
