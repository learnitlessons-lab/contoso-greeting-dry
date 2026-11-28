function greeting(name) {
  return `Hello, ${(name || '').trim() || 'friend'}! Welcome to Contoso.`;
}
module.exports = { greeting };
