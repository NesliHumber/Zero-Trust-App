// Authentication logic (tokens): Security guard for identity verification

/*
getSecret()
  Retrieves secret key from environment variable and make sure it exists
  That secret is used to create the token & used again to verify the token
  If someone knows the secret they can fake tokens
generateToken(user)
  Creates JWT with:
  userId
  username
  expiry (1 hour)
verifyToken(token)
  Checks if token is valid
  Returns decoded user OR null
*/

const jwt = require("jsonwebtoken");

function getSecret() {
  const secret = process.env.SECRET_KEY;
  if (!secret) throw new Error("SECRET_KEY is missing");
  return secret;
}

function generateToken(user) {
  return jwt.sign({ userId: user.id, username: user.username }, getSecret(), {
    expiresIn: "1h",
  });
}
// Generates a token and sends it back to frontend

function verifyToken(token) {
  try {
    return jwt.verify(token, getSecret());
  } catch {
    return null;
  }
}

module.exports = { generateToken, verifyToken };