import {
    Building2,
    Check,
    ChevronRight,
    Copy,
    Download,
    ExternalLink,
    Eye,
    EyeOff,
    Globe,
    KeyRound,
    Laptop,
    Lock,
    Mail,
    Moon,
    Printer,
    RotateCcw,
    ShieldCheck,
    Smartphone,
    Sun,
    User,
    X
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { IconName, IconProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

const icons: Record<IconName, LucideIcon> = {
    check: Check,
    chevronRight: ChevronRight,
    close: X,
    copy: Copy,
    device: Laptop,
    download: Download,
    external: ExternalLink,
    eye: Eye,
    eyeOff: EyeOff,
    globe: Globe,
    key: KeyRound,
    lock: Lock,
    mail: Mail,
    moon: Moon,
    organization: Building2,
    phone: Smartphone,
    print: Printer,
    restart: RotateCcw,
    shield: ShieldCheck,
    sun: Sun,
    user: User
};

/** Icons that point in the direction of reading: mirrored where text runs from right to left. */
const directional = new Set<IconName>(["chevronRight"]);

/** Icons are decoration: the text or the accessible name beside them carries the meaning. */
export function Icon(props: IconProps) {
    const { name, size } = props;

    const LucideIcon = icons[name];

    return (
        <LucideIcon
            aria-hidden="true"
            focusable="false"
            size={size ?? "1em"}
            // Tailwind's reset makes every svg a block: inside a text the icon must stay in the line.
            className={cx(
                "inline-block shrink-0 align-[-0.125em]",
                directional.has(name) && "rtl:-scale-x-100"
            )}
        />
    );
}
