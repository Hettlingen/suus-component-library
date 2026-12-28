import styles from "./avatar.module.css";

import React, { useState } from 'react';

export interface AvatarProps {
    // Pflicht: Bild-URL des Avatars — oder alternativ children (SVG-Icon-Komponente)
    src?: string;
    // Optionales Alt-Text für Accessibility
    alt?: string;
    // Größe des Avatars in Pixel
    size?: number;
    // Form: circle oder square
    shape?: 'circle' | 'square';
    // Zusätzliche CSS-Klasse
    className?: string;
    // Optionaler Click-Handler
    onClick?: React.MouseEventHandler<HTMLDivElement>;
    // Optionales Bild-Fallback-Bild-URL, falls das Hauptbild nicht geladen wird
    fallbackSrc?: string;
    // SVG-Icon-Komponente als Alternative zu src — erlaubt CSS fill-Hover-Styles
    children?: React.ReactNode;
}

function AvatarImage({src, fallbackSrc, alt}: Pick<AvatarProps, "src" | "fallbackSrc" | "alt">) {
    const [source, setSource] = useState(src);
    if (!source) return <span aria-hidden="true" />;

    return (
        <img
            src={source}
            alt={alt}
            onError={() => setSource(source === fallbackSrc ? undefined : fallbackSrc)}
        />
    );
}

export function Avatar({
    src,
    alt = 'Avatar',
    size = 40,
    shape = 'circle',
    className,
    onClick,
    fallbackSrc,
    children,
}: AvatarProps) {
    const wrapperStyle: React.CSSProperties & Record<'--avatar-size' | '--avatar-radius', string> = {
        '--avatar-size': `${size}px`,
        '--avatar-radius': shape === 'circle' ? '50%' : '0',
    };

    return (
        <div
            className={[styles.avatar, className].filter(Boolean).join(' ')}
            style={wrapperStyle}
            onClick={onClick}
            aria-label={alt}
            role="img"
        >
            {children ?? <AvatarImage key={src} src={src} alt={alt} fallbackSrc={fallbackSrc} />}
        </div>
    );
}
