import {checkSchema} from "express-validator";

const LoginRegisterSchema = checkSchema({
  email: {
    in: ["body"],
    isEmail: true,
    normalizeEmail: true,
    trim: true
  },
  password: {
    in: ["body"],
    isLength: {options: {min: 8}},
    isString: true
  }
});

export {LoginRegisterSchema};
