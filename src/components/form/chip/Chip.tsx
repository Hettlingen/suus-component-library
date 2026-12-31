import { useState } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Chip.module.css";

export type ChipProps = {
    children: ReactNode;
    variant?: "glassy" | "default";
    /** If true the chip toggles. If false and no onClick is provided, it renders as a presentation-only span. */
    clickable?: boolean;
    /** Controlled checked state. If provided the component is controlled. */
    checked?: boolean;
    /** Uncontrolled initial checked state. */
    defaultChecked?: boolean;
    /** Called with the new checked state when the chip is toggled. */
    onCheckedChange?: (checked: boolean) => void;
    /** Optional trailing control, such as a remove button. Renders the chip as a non-toggleable container. */
    trailingAction?: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;


/**
 * A reusable Chip component that can be used across the application.
 *
 * How to use it in your application:
 *
 * <Chip>Bio</Chip>
 * <Chip variant="glassy">Sugarcane</Chip>
 * <Chip className={styles.myCustomChip}>Limited Edition</Chip>
 *
 * ODER:
 *
 * <div className="chips">
 *    {(profile.interests ?? []).map((interest) => (
 *       <Chip key={interest.label}>{interest.label.toUpperCase()}</Chip>
 *    ))}
 * </div>
 */
export default function Chip({
    children,
    variant = "default",
    clickable = true,
    checked,
    defaultChecked = false,
    onCheckedChange,
    trailingAction,
    className,
    onClick,
    ...rest
}: ChipProps) {
    const [internalChecked, setInternalChecked] = useState<boolean>(defaultChecked);

    const isControlled = typeof checked === "boolean";
    const currentChecked = isControlled ? (checked as boolean) : internalChecked;

    const isInteractive = (clickable || typeof onClick === "function") && !trailingAction;

    function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
        const next = !currentChecked;

        if (!isControlled) {
            setInternalChecked(next);
        }

        onCheckedChange?.(next);
        onClick?.(event);
    }

    const variantClass = variant === "glassy" ? styles.chipGlassy : styles.chipDefault;
    const checkedClass = currentChecked ? styles.chipChecked : "";
    const interactiveClass = isInteractive ? styles.chipInteractive : "";
    const disabledClass = !isInteractive ? styles.chipDisabled : "";
    const trailingActionClass = trailingAction ? styles.chipWithTrailingAction : "";

    if (!isInteractive) {
        return (
            <span
                className={[styles.chip, variantClass, checkedClass, disabledClass, trailingActionClass, className ?? ""]
                    .filter(Boolean)
                    .join(" ")}
            >
                {trailingAction ? <span className={styles.chipContent}>{children}</span> : children}
                {trailingAction ? <span className={styles.chipTrailingAction}>{trailingAction}</span> : null}
            </span>
        );
    }

    return (
        <button
            type="button"
            aria-pressed={currentChecked}
            className={[styles.chip, variantClass, checkedClass, interactiveClass, className ?? ""]
                .filter(Boolean)
                .join(" ")}
            onClick={handleClick}
            {...rest}
        >
            {children}
        </button>
    );
}

