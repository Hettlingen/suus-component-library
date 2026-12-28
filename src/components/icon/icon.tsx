import type { CSSProperties, ReactNode } from "react";
import { IconBadge } from "../icon-badge";
import styles from "./icon.module.css";

export type IconProps = {
    icon: ReactNode;
    badgeCount?: number;
    size?: number;
    badgeColor?: string;
    className?: string;
};

/** @deprecated Use a named icon directly or wrap it in IconBadge. */
export default function Icon({ icon, badgeCount = 0, size = 32, badgeColor, className }: IconProps) {
    const style = {
        width: size,
        height: size,
        fontSize: size,
        "--icon-badge-background": badgeColor,
    } as CSSProperties;

    return (
        <span className={[styles.icon, className].filter(Boolean).join(" ")} style={style}>
            <IconBadge count={badgeCount} className={styles.content}>{icon}</IconBadge>
        </span>
    );
}
