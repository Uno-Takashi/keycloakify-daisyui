/**
 * daisyUI lays a noise texture over buttons, alerts and the current entry of a menu, as a second
 * background image. Its `light` and `dark` themes switch the texture off (`--noise: 0`), but axe
 * cannot measure the contrast of a text that has any background image behind it. Without the
 * image the accessibility tests measure these texts as well.
 */
export const noTexture = "bg-none";

/** Joins class names, leaving out what is not a string: `cx("btn", isBlock && "btn-block")`. */
export function cx(...names: (string | false | undefined)[]): string {
    return names.filter(name => typeof name === "string" && name !== "").join(" ");
}
