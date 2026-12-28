import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { LocaleMenuProps } from "../../src/login/ui-contract";
import { cx, noTexture } from "./classes";
import { Icon } from "./Icon";

function entriesOf(menu: HTMLElement | null): HTMLElement[] {
    return [...(menu?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])];
}

/**
 * daisyUI's `dropdown` with a `menu` inside. daisyUI opens a dropdown with CSS alone, while the
 * focus is inside it; here React opens and closes it (`dropdown-open`, `dropdown-close`) so
 * that `aria-expanded` is true exactly while the menu is shown, and the keys of a menu work:
 * arrows, Home and End move, a letter jumps to a language, Escape closes.
 */
export function LocaleMenu(props: LocaleMenuProps) {
    const { label, current, languages } = props;

    const [isOpen, setIsOpen] = useState(false);

    const menuId = useId();
    const rootRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const menuRef = useRef<HTMLUListElement>(null);
    /** Which entry gets the focus when the menu opens: the last one after "arrow up". */
    const entryToFocus = useRef<"first" | "last">("first");

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const all = entriesOf(menuRef.current);

        (entryToFocus.current === "first" ? all[0] : all.at(-1))?.focus();

        const closeWhenOutside = (event: PointerEvent) => {
            if (event.target instanceof Node && rootRef.current?.contains(event.target) !== true) {
                setIsOpen(false);
            }
        };

        document.addEventListener("pointerdown", closeWhenOutside);

        return () => document.removeEventListener("pointerdown", closeWhenOutside);
    }, [isOpen]);

    const open = (entry: "first" | "last") => {
        entryToFocus.current = entry;
        setIsOpen(true);
    };

    const onButtonKeyDown = (event: KeyboardEvent) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            open(event.key === "ArrowDown" ? "first" : "last");
        } else if (event.key === "Escape") {
            setIsOpen(false);
        }
    };

    const onMenuKeyDown = (event: KeyboardEvent) => {
        const all = entriesOf(menuRef.current);
        const index = all.indexOf(event.target as HTMLElement);
        const focus = (next: number) => {
            event.preventDefault();
            all.at(next % all.length)?.focus();
        };

        switch (event.key) {
            case "ArrowDown":
                return focus(index + 1);
            case "ArrowUp":
                return focus(index - 1);
            case "Home":
                return focus(0);
            case "End":
                return focus(-1);
            case "Escape":
                setIsOpen(false);
                buttonRef.current?.focus();
                return;
            case "Tab":
                // The focus goes on to the next control of the page; the menu does not stay open behind it.
                setIsOpen(false);
                return;
            case " ":
                // A link only follows Enter; an entry of a menu is also chosen with the space bar.
                event.preventDefault();
                all[index]?.click();
                return;
            default: {
                if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) {
                    return;
                }

                // The next language that starts with the letter, searching on from the current entry.
                const letter = event.key.toLocaleLowerCase();
                const found = [...all.slice(index + 1), ...all.slice(0, index + 1)].find(entry =>
                    (entry.textContent ?? "").trim().toLocaleLowerCase().startsWith(letter)
                );

                found?.focus();
            }
        }
    };

    return (
        <div
            ref={rootRef}
            className={cx("dropdown dropdown-end", isOpen ? "dropdown-open" : "dropdown-close")}
        >
            <button
                ref={buttonRef}
                id="kc-current-locale-link"
                type="button"
                className={cx("btn btn-ghost btn-sm", noTexture)}
                aria-label={`${label}: ${current.label}`}
                aria-haspopup="menu"
                aria-expanded={isOpen}
                aria-controls={menuId}
                onClick={() => (isOpen ? setIsOpen(false) : open("first"))}
                onKeyDown={onButtonKeyDown}
            >
                <Icon name="globe" size={16} />
                {current.label}
            </button>
            <ul
                ref={menuRef}
                id={menuId}
                role="menu"
                aria-label={label}
                className="dropdown-content menu z-10 mt-1 max-h-[60vh] w-52 flex-nowrap overflow-y-auto rounded-box border border-base-content/10 bg-base-100 shadow-sm"
                onKeyDown={onMenuKeyDown}
            >
                {languages.map(({ languageTag, label: languageLabel, href }, index) => (
                    <li key={languageTag} role="none">
                        <a
                            id={`language-${index + 1}`}
                            role="menuitem"
                            href={href}
                            lang={languageTag}
                            tabIndex={-1}
                            aria-current={languageTag === current.languageTag ? "true" : undefined}
                            // daisyUI shows the focus of an entry by its background, which the
                            // current language already has: the outline shows it on every entry.
                            className={cx(
                                "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid",
                                noTexture
                            )}
                        >
                            {languageLabel}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
