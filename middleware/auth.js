const jwt = require("jsonwebtoken");

const secret = process.env.JWT_SECRET || "memoriesAppSecret";

// Auth middleware — verifies JWT and attaches req.userId
const auth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: "No authentication token provided." });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Invalid authorization header format." });
    }

    // Custom JWT tokens are shorter (< 500 chars); Google OAuth tokens are longer (> 500 chars)
    const isCustomAuth = token.length < 500;

    let decodedData;

    if (token && isCustomAuth) {
      decodedData = jwt.verify(token, secret);
      req.userId = decodedData?.id;
    } else {
      decodedData = jwt.decode(token);
      req.userId = decodedData?.sub;
    }

    next();
  } catch (error) {
    console.error("Auth middleware error:", error.message);
    res.status(401).json({ message: "Unauthenticated or token expired." });
  }
};

module.exports = auth;
