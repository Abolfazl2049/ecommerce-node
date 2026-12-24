#!/usr/bin/env node

import fs from "fs";
import path from "path";

const packageJson = await import("../package.json");
const version = packageJson.version;

const constantsPath = path.join(__dirname, "../src/config/version.ts");
const constantsContent = `export const APP_VERSION = "${version}";\n`;

fs.writeFileSync(constantsPath, constantsContent);
console.log(`Updated APP_VERSION to ${version} in version.ts`);
