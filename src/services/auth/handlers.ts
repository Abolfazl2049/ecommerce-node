import {RequestHandler} from "express";
import {genPassword, issueJWT, validPassword} from "./lib.js";
import {db} from "#src/prisma/index.js";

const parseExpiresToMs = (expires?: string) => {
  if (!expires) return undefined;

  const value = parseInt(expires, 10);
  if (expires.endsWith("d")) return value * 24 * 60 * 60 * 1000;
  if (expires.endsWith("h")) return value * 60 * 60 * 1000;
  if (expires.endsWith("m")) return value * 60 * 1000;
  return undefined;
};

const signin: RequestHandler = async (req, res, next) => {
  try {
    const email = String(req.body.email).trim().toLowerCase();
    const password = String(req.body.password);

    let user = await db.orm.public.User.where({email}).first();

    if (!user) {
      const saltHash = genPassword(password);

      user = await db.orm.public.User.create({
        name: email.split("@")[0] || "User",
        email,
        passwordHash: saltHash.hash,
        passwordSalt: saltHash.salt
      });
    } else if (!validPassword(password, user.passwordHash, user.passwordSalt)) {
      throw {status: 401, message: "wrong password or email"};
    }

    const tokenObject = issueJWT(user);
    const rawToken = tokenObject.token.replace(/^Bearer\s+/, "");

    res.cookie("auth_token", rawToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: parseExpiresToMs(tokenObject.expires)
    });

    res.status(200).json({token: tokenObject.token, expiresIn: tokenObject.expires});
  } catch (err) {
    next(err);
  }
};

export {signin};
