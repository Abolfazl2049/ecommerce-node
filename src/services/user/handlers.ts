import {RequestHandler} from "express";
import {db} from "#src/prisma/index.js";

const getMyProfile: RequestHandler = async (req, res, next) => {
  try {
    const userId = Number(req.user);

    if (!Number.isInteger(userId)) {
      res.sendStatus(401);
      return;
    }

    const user = await db.orm.public.User.where({id: userId}).first();

    res.json(user);
  } catch (err) {
    next(err);
  }
};

export {getMyProfile};
