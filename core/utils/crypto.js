/**
 * core/utils/crypto.js
 * Utility functions for client-side cryptography.
 */

/**
 * Hashes a string using SHA-256.
 * @param {string} message The plain text message to hash
 * @returns {Promise<string>} The hex-encoded SHA-256 hash
 */
export async function sha256(message) {
  // Encode the message as UTF-8
  const msgBuffer = new TextEncoder().encode(message);
  
  // Hash the message using the Web Crypto API
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  
  // Convert ArrayBuffer to Array
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  
  // Convert bytes to hex string
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  
  return hashHex;
}
