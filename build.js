import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";

const clientFiles = [
  "index.html",
  "shop.html",
  "styles.css",
  "script.js",
  "john-hero.jpeg",
  "john-pink.jpeg",
  "john-profile.jpeg",
];

if (existsSync("dist")) rmSync("dist", { recursive: true });
mkdirSync("dist/client", { recursive: true });
mkdirSync("dist/server", { recursive: true });
mkdirSync("dist/.openai", { recursive: true });

clientFiles.forEach((file) => copyFileSync(file, `dist/client/${file}`));
copyFileSync("server.js", "dist/server/index.js");
copyFileSync(".openai/hosting.json", "dist/.openai/hosting.json");

writeFileSync(
  "dist/server/wrangler.json",
  JSON.stringify({
    name: "john-laptop-hub",
    main: "index.js",
    compatibility_date: "2026-07-29",
    compatibility_flags: ["nodejs_compat"],
    assets: {
      directory: "../client",
      not_found_handling: "none",
      binding: "ASSETS",
    },
    no_bundle: true,
  }),
);
