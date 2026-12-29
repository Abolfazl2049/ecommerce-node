import AdminJS, {DefaultAuthProvider} from "adminjs";
import AdminJSExpress from "@adminjs/express";
import {createPrisma8Adapter} from "@adminjs/prisma/prisma8";
import {dark, light, noSidebar} from "@adminjs/themes";
import {contract, db} from "#src/prisma/db.js";
import "dotenv/config.js";
import process from "process";

const {Database, Resource, getModelByName} = createPrisma8Adapter(contract);

AdminJS.registerAdapter({Database, Resource});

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
      resource: {model: getModelByName("Category"), client: db},
      options: {}
    },
    {
      resource: {model: getModelByName("InventoryReservation"), client: db},
      options: {}
    },
    {
      resource: {model: getModelByName("OrderItem"), client: db},
      options: {}
    },
    {
      resource: {model: getModelByName("Order"), client: db},
      options: {}
    },
    {
      resource: {model: getModelByName("Payment"), client: db},
      options: {}
    },
    {
      resource: {model: getModelByName("Product"), client: db},
      options: {}
    },
    {
      resource: {model: getModelByName("User"), client: db},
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
