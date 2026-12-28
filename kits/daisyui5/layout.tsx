import type { CardProps, DividerProps, Gap, StackProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

export function Card(props: CardProps) {
    const { children, footer } = props;

    return (
        <div className="card bg-base-100 shadow-sm">
            <div className="card-body gap-0 sm:p-8">
                {children}
                {footer !== undefined && footer !== null && (
                    <>
                        <div className="divider" />
                        <div className="text-center">{footer}</div>
                    </>
                )}
            </div>
        </div>
    );
}

export function Divider(props: DividerProps) {
    const { children } = props;

    return <div className="divider my-0 text-base-content/70">{children}</div>;
}

// Whole class names: Tailwind finds them by reading this file as text.
const gaps: Record<Gap, string> = { none: "gap-0", xs: "gap-1", sm: "gap-2", md: "gap-4", lg: "gap-6" };

const alignments = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
    stretch: "items-stretch",
    baseline: "items-baseline"
} as const;

const justifications = {
    start: "justify-start",
    center: "justify-center",
    end: "justify-end",
    between: "justify-between"
} as const;

export function Stack(props: StackProps) {
    const {
        id,
        as: Tag = "div",
        direction = "column",
        gap = "md",
        align,
        justify,
        wrap = false,
        className,
        children
    } = props;

    return (
        <Tag
            id={id}
            className={cx(
                "flex",
                direction === "column" ? "flex-col" : "flex-row",
                gaps[gap],
                align !== undefined && alignments[align],
                justify !== undefined && justifications[justify],
                wrap && "flex-wrap",
                className
            )}
        >
            {children}
        </Tag>
    );
}
