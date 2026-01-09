const jwt = require("jsonwebtoken");
import { jwtConfig } from "../config/jwt";

export const generateToken = (userId) => {
  const token = jwt.sign(
    {
      id: userId,
    },
    process.env.JWT_SECRET,
    { expiresIn: jwtConfig.expiresIn }
  );

  return token;
};
