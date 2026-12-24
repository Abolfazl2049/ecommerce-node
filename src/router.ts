import {Router} from "express";
import {router as userRouter} from "./services/user/router.js";
const router = Router();

router.use("/user", userRouter);

export {router};
