import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import fs from "fs";
import path from "path";

const PRIV_KEY = fs.readFileSync(path.resolve("priv_key.pem"), "utf8");

function validPassword(password: string, hash: string, salt: string) {
  const hashVerify = crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(hashVerify, "hex"));
}

function genPassword(password: string) {
  const salt = crypto.randomBytes(32).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");

  return {salt, hash};
}

function issueJWT(user: {id: number}) {
  const expiresIn = "1d";

  const signedToken = jsonwebtoken.sign({sub: user.id}, PRIV_KEY, {expiresIn, algorithm: "RS256"});

  return {
    token: "Bearer " + signedToken,
    expires: expiresIn
  };
}

export {validPassword, genPassword, issueJWT};
