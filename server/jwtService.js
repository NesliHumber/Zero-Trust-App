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

function verifyToken(token) {
  try {
    return jwt.verify(token, getSecret());
  } catch {
    return null;
  }
}

module.exports = { generateToken, verifyToken };