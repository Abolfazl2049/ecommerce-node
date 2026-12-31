import {Router} from "express";
import {router as userRouter} from "./services/user/router.js";
import {router as authRouter} from "./services/auth/router.js";

const router = Router();

router.use("/auth", authRouter);
router.use("/user", userRouter);

export {router};
