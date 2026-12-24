#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const packageJson = require("../package.json");
const version = packageJson.version;

const constantsPath = path.join(__dirname, "../src/config/version.ts");
const constantsContent = `export const APP_VERSION = "${version}";\n`;

fs.writeFileSync(constantsPath, constantsContent);
console.log(`Updated APP_VERSION to ${version} in version.ts`);
