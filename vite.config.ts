import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { keycloakify } from "keycloakify/vite-plugin";
import { defineConfig } from "vite";
import { settingNames } from "./src/login/settings.ts";

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        keycloakify({
            themeName: "daisyui",
            accountThemeImplementation: "none",
            // Keycloak passes these environment variables of the server to the theme.
            environmentVariables: settingNames.map(name => ({ name, default: "" }))
        })
    ]
});
