import type { ReactNode } from "react";
import styles from "./icon-badge.module.css";

export type IconBadgeProps = {
    children: ReactNode;
    count: number;
    className?: string;
};

/** Include the full count in the accessible label of the surrounding link or button. */
export function IconBadge({ children, count, className }: IconBadgeProps) {
    return (
        <span className={[styles.root, className].filter(Boolean).join(" ")}>
            {children}
            {count > 0 && (
                <span className={styles.badge} aria-hidden="true">
                    {count > 99 ? "99+" : count}
                </span>
            )}
        </span>
    );
}
