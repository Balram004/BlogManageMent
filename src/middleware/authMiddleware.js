const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  try {
    let token = req.headers["authorization"];

    if (!token) {
      return res.status(401).json({ msg: "Token Required" });
    }
    // console.log(token);

    token = token.split(" ")[1];
    // console.log(token);

    jwt.verify(token, "Blog-Management", (err, decoded) => {
      if (err) {
        return res.status(401).json({ msg: "Invalid or Expired Token" });
      }

      req.userId = decoded.userId;

      next();
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

module.exports = auth;
