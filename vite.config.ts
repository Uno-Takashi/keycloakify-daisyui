import { appendFileSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { keycloakify } from "keycloakify/vite-plugin";
import { defineConfig, type Plugin } from "vite";
import { kit, kitAlias } from "./kits/kit.ts";
import { settingNames } from "./src/login/settings.ts";

const licences = "third-party-licenses.md";

/** Vite lists the packages of the JavaScript. Tailwind compiles these into the stylesheet, where Vite does not see them. */
function stylesheetLicences(packages: string[]): Plugin {
    return {
        name: "stylesheet-licences",
        apply: "build",
        writeBundle({ dir = "dist" }) {
            for (const name of packages) {
                const root = join(import.meta.dirname, "kits", kit, "node_modules", name);
                const { version, license } = JSON.parse(readFileSync(join(root, "package.json"), "utf8")) as {
                    version: string;
                    license: string;
                };
                const file = readdirSync(root).find(entry => /^licen[cs]e/i.test(entry));

                if (file === undefined) {
                    throw new Error(`${name} comes without a licence file.`);
                }

                const text = readFileSync(join(root, file), "utf8").trim();

                appendFileSync(join(dir, licences), `\n## ${name} - ${version} (${license})\n\n${text}\n`);
            }
        }
    };
}

// https://vite.dev/config/
export default defineConfig({
    resolve: { alias: kitAlias },
    // The jar contains other people's code: their licences go with it.
    build: { license: { fileName: licences } },
    plugins: [
        react(),
        tailwindcss(),
        stylesheetLicences(["daisyui", "tailwindcss"]),
        keycloakify({
            themeName: "daisyui",
            accountThemeImplementation: "none",
            // Keycloak passes these environment variables of the server to the theme.
            environmentVariables: settingNames.map(name => ({ name, default: "" }))
        })
    ]
});
