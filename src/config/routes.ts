import {RouteMethod, type RouteMetaRegistry} from "express-route-meta";

const routeMeta: RouteMetaRegistry = [
  {
    path: /^\/auth\/signin$/,
    method: RouteMethod.POST,
    accessType: "public",
    domain: "auth"
  },
  {
    path: /^\/user\/me$/,
    method: RouteMethod.GET,
    accessType: "private",
    domain: "user"
  }
];

export {routeMeta};
