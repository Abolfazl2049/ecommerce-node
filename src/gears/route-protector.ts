import {NextFunction, Request, Response} from "express";
import passport from "passport";
import {findRouteMeta} from "express-route-meta";
import {routeMeta} from "#src/config/routes.js";

const routeProtector = (req: Request, res: Response, next: NextFunction) => {
  const meta = findRouteMeta(req, routeMeta);

  if (meta?.accessType === "private") {
    passport.authenticate("jwt", {session: false})(req, res, next);
    return;
  }

  next();
};

export default routeProtector;
