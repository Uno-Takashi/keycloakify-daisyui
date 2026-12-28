import { useLayoutEffect } from "react";
import type { ThemeRootProps, ThemeSettings } from "../../src/login/ui-contract";
import "./styles.css";

/** Relative luminance of a `#rgb` or `#rrggbb` colour, as WCAG defines it. */
function luminance(hex: string): number {
    // `#17f` is short for `#1177ff`.
    const digits = hex.length === 4 ? hex.slice(1).replaceAll(/./g, "$&$&") : hex.slice(1);

    const [red = 0, green = 0, blue = 0] = [0, 2, 4].map(start => {
        const channel = Number.parseInt(digits.slice(start, start + 2), 16) / 255;

        return channel <= 0.040_45 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });

    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** Black or white, whichever is easier to read on the colour. */
function readableOn(hex: string): "#000000" | "#ffffff" {
    const background = luminance(hex);

    return 1.05 / (background + 0.05) >= (background + 0.05) / 0.05 ? "#ffffff" : "#000000";
}

/** The largest radius of the settings, see `settings.ts`. */
const maxRadius = 32;

/**
 * The administrator's settings as daisyUI's theme variables. They are set on `<html>`, where
 * they take precedence over the values of the theme.
 */
function themeVariables(settings: Pick<ThemeSettings, "primaryColor" | "radius">) {
    const { primaryColor, radius } = settings;

    return {
        ...(primaryColor !== undefined && {
            "--color-primary": primaryColor,
            // daisyUI pairs every colour with one for the text on it.
            "--color-primary-content": readableOn(primaryColor)
        }),
        ...(radius !== undefined && {
            // Buttons and fields get the radius as it is. daisyUI's themes round boxes (card,
            // alert, menu) twice as much, and a checkbox must stay different from a radio.
            "--radius-field": `${radius}px`,
            "--radius-box": `${Math.min(radius * 2, maxRadius)}px`,
            "--radius-selector": `${Math.min(radius * 2, 8)}px`
        })
    };
}

export function ThemeRoot(props: ThemeRootProps) {
    const { settings, scheme, children } = props;

    const { primaryColor, radius } = settings;

    // Before the browser paints: no flash of the other scheme.
    useLayoutEffect(() => {
        const root = document.documentElement;

        root.dataset["theme"] = scheme;

        return () => {
            delete root.dataset["theme"];
        };
    }, [scheme]);

    useLayoutEffect(() => {
        const { style } = document.documentElement;
        const variables = Object.entries(themeVariables({ primaryColor, radius }));

        for (const [name, value] of variables) {
            style.setProperty(name, value);
        }

        return () => {
            for (const [name] of variables) {
                style.removeProperty(name);
            }
        };
    }, [primaryColor, radius]);

    return <>{children}</>;
}
