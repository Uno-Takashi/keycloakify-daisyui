import { useId, useState } from "react";
import type {
    ChoiceInputProps,
    FieldProps,
    PasswordInputProps,
    SelectProps,
    TextareaProps,
    TextInputProps
} from "../../src/login/ui-contract";
import { cx, noTexture } from "./classes";
import { Icon } from "./Icon";

/**
 * daisyUI's `fieldset` with its `fieldset-legend`, on a `div` and a `label`: a legend names a
 * group, but only a label that points at the control names the control. A field without
 * `htmlFor` holds several controls (radios, checkboxes, the values of one attribute): it is a
 * group, named by its label.
 */
export function Field(props: FieldProps) {
    const {
        htmlFor,
        label,
        required = false,
        error,
        errorId,
        helpBefore,
        helpBeforeId,
        helpAfter,
        helpAfterId,
        hidden = false,
        children
    } = props;

    const labelId = useId();

    const isGroup = htmlFor === undefined && label !== undefined;

    const LabelTag = htmlFor === undefined ? "span" : "label";

    return (
        <div
            className="fieldset"
            hidden={hidden}
            role={isGroup ? "group" : undefined}
            aria-labelledby={isGroup ? labelId : undefined}
        >
            {label !== undefined && (
                <LabelTag className="fieldset-legend" id={isGroup ? labelId : undefined} htmlFor={htmlFor}>
                    {/* One child: the legend is a flex container and would lay out every piece of
                        the label as a column of its own. */}
                    <span>
                        {label}
                        {required && (
                            <span aria-hidden="true" className="kc-tone-error">
                                {" "}
                                *
                            </span>
                        )}
                    </span>
                </LabelTag>
            )}
            {helpBefore !== undefined && (
                <p id={helpBeforeId} className="text-base-content/70" aria-live="polite">
                    {helpBefore}
                </p>
            )}
            {children}
            {error !== undefined && error !== null && error !== false && (
                <p id={errorId} className="kc-tone-error" aria-live="polite">
                    {error}
                </p>
            )}
            {helpAfter !== undefined && (
                <p id={helpAfterId} className="text-base-content/70" aria-live="polite">
                    {helpAfter}
                </p>
            )}
        </div>
    );
}

export function TextInput(props: TextInputProps) {
    const { invalid = false, data, ...rest } = props;

    return (
        <input
            {...rest}
            {...data}
            className={cx("input w-full", invalid && "input-error")}
            aria-invalid={invalid ? true : undefined}
        />
    );
}

/** daisyUI's `join`: the field and the button that shows the password share one frame. */
export function PasswordInput(props: PasswordInputProps) {
    const { invalid = false, data, showLabel, hideLabel, toggleTabIndex, ...rest } = props;

    const [isRevealed, setIsRevealed] = useState(false);

    return (
        <div className="join w-full">
            <input
                {...rest}
                {...data}
                type={isRevealed ? "text" : "password"}
                className={cx("input join-item w-full", invalid && "input-error")}
                aria-invalid={invalid ? true : undefined}
            />
            <button
                type="button"
                className={cx("btn join-item btn-square", noTexture)}
                tabIndex={toggleTabIndex}
                aria-label={isRevealed ? hideLabel : showLabel}
                aria-controls={rest.id}
                aria-pressed={isRevealed}
                onClick={() => setIsRevealed(current => !current)}
            >
                <Icon name={isRevealed ? "eyeOff" : "eye"} size={18} />
            </button>
        </div>
    );
}

export function Textarea(props: TextareaProps) {
    const { invalid = false, data, ...rest } = props;

    return (
        <textarea
            {...rest}
            {...data}
            className={cx("textarea w-full", invalid && "textarea-error")}
            aria-invalid={invalid ? true : undefined}
        />
    );
}

/** daisyUI styles the browser's own `<select>`, which posts its value by itself. */
export function Select(props: SelectProps) {
    const {
        id,
        name,
        options,
        multiple = false,
        value,
        allowEmpty = false,
        disabled,
        invalid = false,
        size,
        data,
        onChange,
        onBlur
    } = props;

    const isListBox = multiple || (size !== undefined && size > 1);

    return (
        <select
            {...data}
            id={id}
            name={name}
            multiple={multiple}
            // A string for a single select, an array for a multiple one: what React expects.
            value={multiple ? [value].flat() : [value].flat()[0]}
            disabled={disabled}
            size={size}
            className={cx(
                "select w-full",
                // A list of several rows has no arrow and is as high as its rows.
                isListBox && "h-auto bg-none",
                invalid && "select-error"
            )}
            aria-invalid={invalid ? true : undefined}
            aria-describedby={props["aria-describedby"]}
            onChange={event =>
                onChange(
                    multiple
                        ? [...event.target.selectedOptions].map(option => option.value)
                        : event.target.value
                )
            }
            onBlur={onBlur}
        >
            {allowEmpty && !multiple && (
                // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- "nothing chosen" has no text, as in Keycloak's own select
                <option value="" />
            )}
            {options.map(option => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
}

/**
 * daisyUI's `label` around the box and its text. The label of a choice is content, not a hint:
 * it keeps the colour of the text and may wrap.
 */
function Choice(props: ChoiceInputProps & { type: "checkbox" | "radio" }) {
    const { type, invalid = false, onChange, onBlur, children, ...rest } = props;

    return (
        <label className="label items-start gap-2 text-sm whitespace-normal text-base-content">
            <input
                {...rest}
                type={type}
                className={
                    type === "checkbox"
                        ? cx("checkbox checkbox-sm", invalid && "checkbox-error")
                        : cx("radio radio-sm", invalid && "radio-error")
                }
                aria-invalid={invalid ? true : undefined}
                onChange={event => onChange?.(event.target.checked)}
                onBlur={onBlur}
            />
            <span className="min-w-0 wrap-anywhere">{children}</span>
        </label>
    );
}

export function Checkbox(props: ChoiceInputProps) {
    return <Choice {...props} type="checkbox" />;
}

/** Native radios that share a `name` are one group: nothing has to be kept in step. */
export function Radio(props: ChoiceInputProps) {
    return <Choice {...props} type="radio" />;
}
