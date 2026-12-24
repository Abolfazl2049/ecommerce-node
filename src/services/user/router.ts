import {Router} from "express";
import {getMyProfile} from "./handlers.js";

const router = Router();
router.get("/me", getMyProfile);

export {router};
