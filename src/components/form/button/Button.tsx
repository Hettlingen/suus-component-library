import type {ButtonHTMLAttributes, CSSProperties, MouseEvent, ReactNode} from "react";
import styles from "./Button.module.css";

export type ColorToken =
    | "--color-juice-sugarcane"
    | "--color-juice-tamarind"
    | "--color-juice-guarana"
    | "--color-juice-icetea"
    | "--color-text-light"
    | "--color-text-dark";

export type ButtonProps = {
    label: string;
    onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    loading?: boolean;
    buttonType?: "primary" | "secondary";
    variant?: "default" | "glassy";
    colorToken?: ColorToken;
    icon?: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick" | "disabled">;

/**
 * A customizable button component that supports different variants, loading states, and color tokens.
 */
export default function Button({
                                        label,
                                        onClick,
                                        type = "button",
                                        disabled = false,
                                        loading = false,
                                        buttonType = "primary",
                                        variant = "default",
                                        colorToken = "--color-juice-sugarcane",
                                        icon,
                                        ...rest
                                    }: ButtonProps) {
    const isDisabled = disabled || loading;

    const styleButtonColor = {
        "--button-background-color": `var(${colorToken})`,
    } as CSSProperties;

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={isDisabled}
            style={styleButtonColor}
            className={[
                styles.suusButton,
                styles[buttonType],
                variant === "glassy" ? styles.glassy : "",
                loading ? styles.loading : "",
            ]
                .filter(Boolean)
                .join(" ")}
            aria-busy={loading}
            {...rest}
        >
            {loading ? (
                <span
                    className={[
                        styles.loader,
                        buttonType === "secondary" && variant === "default" ? styles.loaderSecondary : "",
                        variant === "glassy" ? styles.loaderGlassy : "",
                    ].filter(Boolean).join(" ")}
                    aria-hidden="true"
                />
            ) : (
                <>
                    {icon ? <span className={styles.icon}>{icon}</span> : null}
                    <span className={styles.label}>{label}</span>
                </>
            )}
        </button>
    );
}
