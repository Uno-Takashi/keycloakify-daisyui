import type {
    ButtonProps,
    ChoiceButtonProps,
    IconButtonProps,
    LinkButtonProps
} from "../../src/login/ui-contract";
import { cx, noTexture } from "./classes";
import { Icon } from "./Icon";

const variants = {
    primary: "btn-primary",
    default: undefined,
    danger: "btn-error",
    // Not `btn-link`: its text is the primary colour, which is hard to read on the dark theme.
    text: "btn-ghost"
} as const;

/**
 * daisyUI's button has a fixed height. A long translation on a narrow phone takes two lines
 * and would run out of the button, so the height may grow with the text.
 */
function buttonClass(variant: keyof typeof variants, block: boolean | undefined, className?: string) {
    return cx(
        "btn h-auto min-h-(--size) py-1.5",
        noTexture,
        variants[variant],
        block === true && "btn-block",
        className
    );
}

export function Button(props: ButtonProps) {
    const {
        id,
        variant = "default",
        type = "button",
        name,
        value,
        form,
        formNoValidate,
        disabled,
        block,
        icon,
        tabIndex,
        autoFocus,
        className,
        data,
        onClick,
        children
    } = props;

    return (
        <button
            {...data}
            id={id}
            // oxlint-disable-next-line react/button-has-type -- one of the three values of the contract
            type={type}
            name={name}
            value={value}
            form={form}
            formNoValidate={formNoValidate}
            disabled={disabled}
            tabIndex={tabIndex}
            autoFocus={autoFocus}
            className={buttonClass(variant, block, className)}
            aria-label={props["aria-label"]}
            aria-controls={props["aria-controls"]}
            onClick={onClick}
        >
            {icon !== undefined && <Icon name={icon} />}
            {children}
        </button>
    );
}

export function LinkButton(props: LinkButtonProps) {
    const { id, href, variant = "default", block, iconNode, tabIndex, children } = props;

    return (
        <a id={id} href={href} tabIndex={tabIndex} className={buttonClass(variant, block)}>
            {iconNode}
            {children}
        </a>
    );
}

export function IconButton(props: IconButtonProps) {
    const { id, icon, tabIndex, onClick } = props;

    return (
        <button
            id={id}
            type="button"
            tabIndex={tabIndex}
            className={cx("btn btn-circle btn-ghost", noTexture)}
            aria-label={props["aria-label"]}
            aria-pressed={props["aria-pressed"]}
            onClick={onClick}
        >
            <Icon name={icon} size={18} />
        </button>
    );
}

export function ChoiceButton(props: ChoiceButtonProps) {
    const { id, type = "submit", name, value, icon, disabled, title, description, onClick } = props;

    return (
        <button
            id={id}
            // oxlint-disable-next-line react/button-has-type -- one of the two values of the contract
            type={type}
            name={name}
            value={value}
            disabled={disabled}
            className={cx("btn btn-block h-auto justify-start gap-4 py-3 text-start font-normal", noTexture)}
            onClick={onClick}
        >
            {icon !== undefined && <Icon name={icon} size={24} />}
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="font-semibold">{title}</span>
                {description !== undefined && <span className="opacity-70">{description}</span>}
            </span>
            <Icon name="chevronRight" />
        </button>
    );
}
