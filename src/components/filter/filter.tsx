import { useId } from "react";
import Checkbox from "../form/checkbox/Checkbox";
import Chip from "../form/chip/Chip";
import DatePicker from "../form/date-picker/DatePicker";
import Dropdown, { type DropDownItem } from "../form/dropdown/Dropdown";
import Switch from "../form/switch/Switch";
import styles from "./filter.module.css";

type RangeAttribute = {
    type: "range";
    min: number;
    max: number;
    step?: number;
    value: readonly [number, number];
    formatValue?: (value: number) => string;
    minLabel?: string;
    maxLabel?: string;
};

export type FilterAttribute = {
    /** Stable and unique within the filter. */
    id: string;
    label: string;
    hidden?: boolean;
    disabled?: boolean;
    error?: string;
} & (
    | {
        type: "chips";
        options: readonly DropDownItem[];
        /** Defaults to multiple. In single mode the first value wins and cannot be deselected. */
        selectionMode?: "single" | "multiple";
        value: readonly string[];
    }
    | { type: "checkbox"; options: readonly DropDownItem[]; value: readonly string[] }
    | { type: "radio"; options: readonly DropDownItem[]; value: string }
    | { type: "dropdown"; options: readonly DropDownItem[]; value: string }
    | RangeAttribute
    | { type: "date"; value: Date | null; minDate?: Date; maxDate?: Date }
    | { type: "switch"; value: boolean }
);

export type FilterSettings = readonly FilterAttribute[];
export type FilterValues = Record<string, FilterAttribute["value"]>;

export type FilterProps = {
    FilterSettings: FilterSettings;
    /** Pass the first argument back as FilterSettings. Values exclude hidden groups. */
    onChange: (settings: FilterSettings, values: FilterValues) => void;
    /** Show the outer border. Defaults to true. */
    showBorder?: boolean;
    /** Show headings above filter controls. Inline option and switch labels stay visible. Defaults to true. */
    showTitle?: boolean;
    className?: string;
};

export function Filter({
    FilterSettings: attributes,
    onChange,
    showBorder = true,
    showTitle = true,
    className,
}: FilterProps) {
    const settings = attributes.map(attribute => {
        if (attribute.type === "chips" && attribute.selectionMode === "single" && attribute.value.length > 1) {
            return { ...attribute, value: attribute.value.slice(0, 1) };
        }
        return attribute;
    });
    const visible = settings.filter(attribute => !attribute.hidden);
    if (!visible.length) return null;

    function handleChange(updated: FilterAttribute) {
        const next = settings.map(attribute => attribute.id === updated.id ? updated : attribute);
        const values = Object.fromEntries(next.filter(a => !a.hidden).map(a => [a.id, a.value]));
        onChange(next, values);
    }

    return (
        <div className={[styles.filter, showBorder && styles.bordered, !showTitle && styles.hideTitles, className].filter(Boolean).join(" ")}>
            {visible.map(attribute => (
                <FilterGroup key={attribute.id} attribute={attribute} onChange={handleChange} />
            ))}
        </div>
    );
}

function FilterGroup({ attribute, onChange }: {
    attribute: FilterAttribute;
    onChange: (next: FilterAttribute) => void;
}) {
    const name = useId();
    const { label, disabled, error } = attribute;
    const props = { name, disabled, label, error };

    if (attribute.type === "dropdown") {
        return <Dropdown {...props} className={styles.dropdown} value={attribute.value}
            options={[...attribute.options]}
            onChange={event => onChange({ ...attribute, value: event.target.value })} />;
    }
    if (attribute.type === "date") {
        return <DatePicker {...props} className={styles.date} value={attribute.value}
            minDate={attribute.minDate} maxDate={attribute.maxDate ?? new Date(9999, 11, 31)}
            onDateChange={value => onChange({ ...attribute, value })} />;
    }
    if (attribute.type === "switch") {
        return <Switch {...props} className={styles.toggle} checked={attribute.value}
            onChange={event => onChange({ ...attribute, value: event.target.checked })} />;
    }

    return (
        <div role={attribute.type === "radio" ? "radiogroup" : "group"} aria-labelledby={name} aria-invalid={!!error}
            aria-describedby={error ? name + "-error" : undefined} className={styles.group}>
            <span className={styles.title} id={name}>{label}</span>
            {attribute.type === "range" ? (
                <Range field={attribute} onChange={value => onChange({ ...attribute, value })} />
            ) : (
                <div className={attribute.type === "chips" ? styles.chips : styles.options}>
                    {attribute.options.map(({ value, label: text }, index) => {
                        if (attribute.type === "radio") {
                            return (
                                <label className={styles.radio} key={value}>
                                    <input type="radio" name={name} disabled={disabled} value={value}
                                        checked={attribute.value === value}
                                        onChange={() => onChange({ ...attribute, value })} />
                                    {text}
                                </label>
                            );
                        }
                        const selected = attribute.value;
                        const checked = selected.includes(value);
                        const handleToggle = () => {
                            if (attribute.type === "chips" && attribute.selectionMode === "single") {
                                if (!checked) onChange({ ...attribute, value: [value] });
                                return;
                            }
                            onChange({
                                ...attribute,
                                value: checked ? selected.filter(item => item !== value) : [...selected, value],
                            });
                        };
                        return attribute.type === "chips" ? (
                            <Chip key={value} className={styles.chip} disabled={disabled}
                                checked={checked} onCheckedChange={handleToggle}>
                                <span className={styles.chipLabel} title={text}>{text}</span>
                            </Chip>
                        ) : (
                            <Checkbox key={value} className={styles.checkbox} name={name + "-" + index}
                                label={text} disabled={disabled} checked={checked} onChange={handleToggle} />
                        );
                    })}
                </div>
            )}
            {error && <span role="alert" id={name + "-error"}>{error}</span>}
        </div>
    );
}

function Range({ field, onChange }: {
    field: FilterAttribute & RangeAttribute;
    onChange: (value: RangeAttribute["value"]) => void;
}) {
    const { min, max, step = 1, value: [low, high], formatValue = String, disabled, label } = field;
    const percent = (value: number) => max > min ? (value - min) * 100 / (max - min) : 0;
    const props = { min, max, step, disabled: disabled || max <= min, type: "range" };

    return (
        <>
            <div className={styles.track} data-at-limit={low === max ? "max" : high === min ? "min" : undefined}>
                <svg aria-hidden="true">
                    <line x1={percent(low) + "%"} x2={percent(high) + "%"} y1="50%" y2="50%" />
                </svg>
                <input {...props} value={low} aria-label={label + " " + (field.minLabel ?? "Minimum")}
                    aria-valuetext={formatValue(low)} aria-valuemax={high}
                    onChange={event => onChange([Math.min(event.target.valueAsNumber, high), high])} />
                <input {...props} value={high} aria-label={label + " " + (field.maxLabel ?? "Maximum")}
                    aria-valuetext={formatValue(high)} aria-valuemin={low}
                    onChange={event => onChange([low, Math.max(event.target.valueAsNumber, low)])} />
            </div>
            <div className={styles.bounds}>
                <span>{formatValue(low)}</span>
                <span>{formatValue(high)}</span>
            </div>
        </>
    );
}
