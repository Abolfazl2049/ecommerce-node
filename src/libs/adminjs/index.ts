import AdminJS, {DefaultAuthProvider} from "adminjs";
import AdminJSExpress from "@adminjs/express";
import AdminJSPrisma from "@adminjs/prisma";
import {dark, light, noSidebar} from "@adminjs/themes";
import {db} from "#src/prisma/db.js";
import "dotenv/config.js";
import process from "process";

// Register Prisma adapter
AdminJS.registerAdapter({Resource: AdminJSPrisma.Resource, Database: AdminJSPrisma.Database});

const authenticate: DefaultAuthProvider["authenticate"] = async (data: {email: string; password: string}, ctx: any) => {
  const envUsername = process.env.ADMIN_PANEL_USERNAME;
  const envPass = process.env.ADMIN_PANEL_PASS;
  if (envPass && envUsername && data.email === envUsername && data.password === envPass) return {email: data.email};
  else return null;
};

const authProvider = new DefaultAuthProvider({
  authenticate,
  // @ts-ignore
  componentLoader: () => {}
});

const admin = new AdminJS({
  resources: [
    {
      resource: db,
      options: {}
    }
  ],
  defaultTheme: dark.id,
  availableThemes: [dark, light, noSidebar],
  branding: {
    companyName: "Ecommerce"
  }
});

const adminRouter = AdminJSExpress.buildAuthenticatedRouter(admin, {
  cookiePassword: "idk",
  provider: authProvider
});

export {admin, adminRouter};
