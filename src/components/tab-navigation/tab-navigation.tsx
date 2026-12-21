import type { KeyboardEvent } from "react";
import styles from "./tab-navigation.module.css";

export type NavigationTab<Key extends string = string> = {
    key: Key;
    label: string;
    disabled?: boolean;
};

export type TabNavigationProps<Key extends string = string> = {
    /** Unique prefix for the tab and panel IDs on this page. */
    id: string;
    label: string;
    tabs: readonly NavigationTab<Key>[];
    activeKey: Key;
    onTabChange: (key: Key) => void;
    className?: string;
};

/** Pair each tab with a tabpanel using id="{id}-panel-{key}" and aria-labelledby="{id}-tab-{key}". */
export function TabNavigation<Key extends string>({
    id, label, tabs, activeKey, onTabChange, className,
}: TabNavigationProps<Key>) {
    const enabled = tabs.filter(tab => !tab.disabled);
    const entry = enabled.find(tab => tab.key === activeKey) ?? enabled[0];

    function navigate(event: KeyboardEvent<HTMLButtonElement>, key: Key) {
        const index = enabled.findIndex(tab => tab.key === key);
        const count = enabled.length;
        if (index < 0) return;

        let target: number;
        switch (event.key) {
            case "ArrowRight": target = (index + 1) % count; break;
            case "ArrowLeft": target = (index + count - 1) % count; break;
            case "Home": target = 0; break;
            case "End": target = count - 1; break;
            default: return;
        }
        event.preventDefault();
        const next = enabled[target];
        event.currentTarget.ownerDocument.getElementById(`${id}-tab-${next.key}`)?.focus();
        if (next.key !== activeKey) onTabChange(next.key);
    }

    if (!tabs.length) return null;

    return (
        <nav aria-label={label} className={className}>
            <div role="tablist" aria-label={label} className={styles.tabs}>
                {tabs.map(tab => (
                    <button
                        key={tab.key}
                        id={`${id}-tab-${tab.key}`}
                        type="button"
                        role="tab"
                        className={styles.tab}
                        aria-selected={activeKey === tab.key}
                        aria-controls={`${id}-panel-${tab.key}`}
                        tabIndex={entry === tab ? 0 : -1}
                        disabled={tab.disabled}
                        onClick={() => onTabChange(tab.key)}
                        onKeyDown={event => navigate(event, tab.key)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
        </nav>
    );
}
