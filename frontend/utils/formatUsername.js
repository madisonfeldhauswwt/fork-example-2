/**
 * Format a username by ensuring it starts with @ symbol
 * @param {string} username - The username to format
 * @returns {string} The formatted username with @ prefix
 */
function formatUsername(username) {
  if (!username || typeof username !== 'string') {
    return '';
  }
  
  const trimmed = username.trim();
  
  if (trimmed.startsWith('@')) {
    return trimmed;
  }
  
  return `@${trimmed}`;
}

/**
 * Remove @ symbol from username if present
 * @param {string} username - The username to clean
 * @returns {string} The username without @ prefix
 */
function cleanUsername(username) {
  if (!username || typeof username !== 'string') {
    return '';
  }
  
  const trimmed = username.trim();
  
  if (trimmed.startsWith('@')) {
    return trimmed.substring(1);
  }
  
  return trimmed;
}

module.exports = { formatUsername, cleanUsername };
