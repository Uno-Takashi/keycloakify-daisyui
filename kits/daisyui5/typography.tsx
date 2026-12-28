import type { CodeBlockProps, HeadingProps, LinkProps, TextProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

/** daisyUI has no heading: Tailwind's reset leaves `h1` to `h3` unstyled, these are their sizes. */
const headingSizes = {
    1: "text-2xl font-bold",
    2: "text-lg font-semibold",
    3: "text-base font-semibold"
} as const;

export function Heading(props: HeadingProps) {
    const { id, level, children } = props;

    const Tag = `h${level}` as const;

    return (
        <Tag id={id} className={cx(headingSizes[level], "wrap-anywhere")}>
            {children}
        </Tag>
    );
}

const tones = {
    default: undefined,
    // daisyUI's own muted text (`label`) is 60 % of the text colour: 5.4:1 on the card, but under
    // 4.5:1 on a button under the pointer. 70 % stays above it everywhere.
    muted: "text-base-content/70",
    // See `styles.css`: daisyUI's status colours are too light for text.
    success: "kc-tone-success",
    info: "kc-tone-info",
    warning: "kc-tone-warning",
    error: "kc-tone-error"
} as const;

export function Text(props: TextProps) {
    const {
        id,
        as: Tag = "span",
        tone = "default",
        size = "md",
        strong = false,
        live = false,
        className,
        children
    } = props;

    return (
        <Tag
            id={id}
            className={cx(
                tones[tone],
                size === "sm" && "text-xs",
                strong && "font-semibold",
                // daisyUI lets a paragraph in a card grow; in a row that pushes its neighbours away.
                Tag === "p" && "grow-0",
                // A long word (an e-mail address, a URL) breaks instead of widening the page.
                "wrap-anywhere",
                className
            )}
            aria-live={live ? "polite" : undefined}
        >
            {children}
        </Tag>
    );
}

export function Link(props: LinkProps) {
    const { id, href, tabIndex, external = false, onClick, children } = props;

    return (
        <a
            id={id}
            href={href}
            tabIndex={tabIndex}
            className="link link-primary"
            aria-label={props["aria-label"]}
            onClick={onClick}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        >
            {children}
        </a>
    );
}

export function CodeBlock(props: CodeBlockProps) {
    const { id, children } = props;

    return (
        <pre
            id={id}
            className="block w-full rounded-field border border-base-300 bg-base-200 px-4 py-3 font-mono text-base wrap-anywhere whitespace-pre-wrap"
        >
            {children}
        </pre>
    );
}
