import {RequestHandler, Router} from "express";
import {validationResult} from "express-validator";
import {signin} from "./handlers.js";
import {LoginRegisterSchema} from "./schema.js";

const validateSignin: RequestHandler = (req, res, next) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    res.status(400).json({errors: result.array()});
    return;
  }
  next();
};

const router = Router();

// Authenticate (creates the user when it doesn't exist)
router.post("/signin", LoginRegisterSchema, validateSignin, signin);

export {router};
