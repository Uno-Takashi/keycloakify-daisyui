import type { DescriptionListProps, ItemListProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

/** daisyUI's `list`, on the elements of a description list. */
export function DescriptionList(props: DescriptionListProps) {
    const { id, items } = props;

    return (
        <dl id={id} className="list rounded-box border border-base-content/10">
            {items.map(({ key, term, description, descriptionId }) => (
                <div key={key} className="list-row px-4 py-3">
                    <dt className="font-semibold">{term}</dt>
                    <dd id={descriptionId}>{description}</dd>
                </div>
            ))}
        </dl>
    );
}

/** Tailwind's reset takes the markers from every list: a list that is not `plain` gets them back. */
export function ItemList(props: ItemListProps) {
    const { id, ordered = false, plain = false, className, items } = props;

    const ListTag = ordered ? "ol" : "ul";

    return (
        <ListTag
            id={id}
            className={cx(
                "flex flex-col gap-2",
                !plain && "ps-6",
                !plain && (ordered ? "list-decimal" : "list-disc"),
                className
            )}
        >
            {items.map(({ key, id: itemId, content }) => (
                <li key={key} id={itemId}>
                    {content}
                </li>
            ))}
        </ListTag>
    );
}
