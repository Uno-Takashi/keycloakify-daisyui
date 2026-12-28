/**
 * What the tests need to know about the component library of this theme.
 * Every other test file is the same in all themes of the family.
 */
import { kit } from "../kits/kit.ts";

/** One entry for each folder in `kits/`. */
const kits = {
    daisyui5: {
        name: "daisyUI",

        /** Packages only the kit may import. */
        packages: /^(daisyui|tailwindcss|@tailwindcss\/|lucide-react)/,

        /**
         * Whether the library's own colours have the contrast WCAG AA asks for (4.5:1).
         * daisyUI's `light` theme does. The primary colour of its `dark` theme does not, see
         * docs/limits.md: the dark pages are checked for everything but contrast.
         */
        paletteHasEnoughContrast: { light: true, dark: false },

        /** A primary colour with enough contrast on white (5.5:1) that is not daisyUI's own. */
        configuredPrimaryColor: "#0f766e"
    }
} as const;

function factsOf(name: string): (typeof kits)[keyof typeof kits] {
    if (!(name in kits)) {
        throw new Error(`tests/library.ts does not describe the kit "${name}".`);
    }

    return kits[name as keyof typeof kits];
}

export const library = {
    /** The name of the theme in Keycloak, as in `vite.config.ts`. */
    themeName: "daisyui",

    /**
     * Where the first Keycloak of the end-to-end tests listens (the second one on the next
     * port). Each theme of the family has its own, so that their tests can run side by side.
     */
    e2ePort: 18120,

    ...factsOf(kit)
} as const;
