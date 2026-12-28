import { CircleCheck, CircleX, Info, TriangleAlert } from "lucide-react";
import type { AlertProps, SpinnerProps } from "../../src/login/ui-contract";
import { cx, noTexture } from "./classes";

/**
 * The filled alert: daisyUI's `alert-soft` and `alert-outline` write the status colour as text
 * on a light background, which is too faint to read in the light theme.
 */
const tones = {
    success: { className: "alert alert-success", ToneIcon: CircleCheck },
    info: { className: "alert alert-info", ToneIcon: Info },
    warning: { className: "alert alert-warning", ToneIcon: TriangleAlert },
    error: { className: "alert alert-error", ToneIcon: CircleX }
} as const;

export function Alert(props: AlertProps) {
    const { id, tone, title, children } = props;

    const { className, ToneIcon } = tones[tone];

    return (
        <div id={id} role="alert" className={cx(className, noTexture)}>
            <ToneIcon aria-hidden="true" focusable="false" size={20} className="shrink-0" />
            <div className="min-w-0 wrap-anywhere">
                {title !== undefined && <div className="font-semibold">{title}</div>}
                <div>{children}</div>
            </div>
        </div>
    );
}

export function Spinner(props: SpinnerProps) {
    const { label } = props;

    return (
        <div className="flex justify-center">
            <output aria-label={label}>
                <span className="loading loading-md loading-spinner" />
            </output>
        </div>
    );
}
