import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { Filter, type FilterProps, type FilterSettings } from "./filter";

const options = (...labels: string[]) => labels.map(label => ({ label, value: label }));

const settings: FilterSettings = [
    { id: "taste", label: "Geschmack", type: "chips", value: ["Zitrone", "Minze"],
        options: options("Zitrone", "Ingwer", "Himbeere", "Minze", "Holunder", "Apfel") },
    { id: "category", label: "Kategorie", type: "dropdown", value: "Limonade",
        options: options("Alle", "Limonade", "Eistee") },
    { id: "volume", label: "Füllmenge", type: "radio", value: "33 cl",
        options: options("33 cl", "50 cl", "100 cl") },
    { id: "features", label: "Eigenschaften", type: "checkbox", value: ["Bio"],
        options: options("Bio", "Fair") },
    { id: "price", label: "Preis pro Stück", type: "range", min: 1.6, max: 6.4,
        step: 0.1, value: [2, 6], formatValue: value => `CHF ${value.toFixed(2)}` },
    { id: "delivery", label: "Lieferdatum", type: "date", value: new Date(2027, 6, 15) },
    { id: "available", label: "Nur verfügbare Artikel", type: "switch", value: true },
];

function Example({ FilterSettings, onChange, ...props }: FilterProps) {
    const [current, setCurrent] = useState(FilterSettings);
    return <Filter {...props} FilterSettings={current} onChange={(next, values) => {
        setCurrent(next);
        onChange(next, values);
    }} />;
}

const meta = {
    title: "Components/Filter",
    component: Filter,
    parameters: { layout: "padded" },
    args: { FilterSettings: settings, showBorder: true, showTitle: true, onChange: fn() },
    render: args => <Example key={JSON.stringify(args.FilterSettings)} {...args} />,
} satisfies Meta<typeof Filter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Mixed: Story = {};
export const WithoutBorder: Story = { args: { showBorder: false } };
export const WithoutTitle: Story = {
    args: { showTitle: false },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Geschmack")).toHaveStyle({ clipPath: "inset(50%)" });
        await expect(canvas.getByRole("group", { name: "Geschmack" })).toBeVisible();
        await expect(canvas.getByRole("combobox", { name: "Kategorie" })).toBeVisible();
        await expect(canvas.getByLabelText("Lieferdatum")).toBeVisible();
        await expect(canvas.getByText("Nur verfügbare Artikel")).toBeVisible();
    },
};
export const Chips: Story = { args: { FilterSettings: settings.slice(0, 1) } };

export const MobileChips: Story = {
    args: {
        showTitle: false,
        showBorder: false,
        FilterSettings: [
            { id: "read", label: "Read status", type: "chips", selectionMode: "single",
                options: options("All", "Unread (2)", "Read"), value: ["Read"] },
            { id: "orders", label: "Bestellstatus", type: "chips", selectionMode: "single",
                options: options("Offene Bestellungen", "Abgeschlossene Bestellungen", "Alle"),
                value: ["Abgeschlossene Bestellungen"] },
        ],
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const readLabel = canvas.getByText("Read");
        await expect(readLabel.scrollWidth).toBeLessThanOrEqual(readLabel.clientWidth);
        for (const button of canvas.getAllByRole("button")) {
            await expect(button).toHaveStyle({ whiteSpace: "nowrap" });
            await expect(button.scrollWidth).toBeLessThanOrEqual(button.clientWidth);
        }
    },
};

export const ChipSelectionModes: Story = {
    args: { FilterSettings: [
        { id: "status", label: "Bestellstatus", type: "chips", selectionMode: "single",
            options: options("Offen", "Abgeschlossen", "Alle"), value: ["Offen"] },
        { id: "taste", label: "Geschmack", type: "chips", selectionMode: "multiple",
            options: options("Zitrone", "Minze"), value: ["Zitrone"] },
    ] },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const closed = canvas.getByRole("button", { name: "Abgeschlossen" });
        await userEvent.click(closed);
        await expect(canvas.getByRole("button", { name: "Offen" })).toHaveAttribute("aria-pressed", "false");
        await userEvent.keyboard(" ");
        await expect(closed).toHaveAttribute("aria-pressed", "true");
        await expect(args.onChange).toHaveBeenCalledTimes(1);

        await userEvent.click(canvas.getByRole("button", { name: "Minze" }));
        await expect(args.onChange).toHaveBeenLastCalledWith(expect.any(Array),
            { status: ["Abgeschlossen"], taste: ["Zitrone", "Minze"] });
        await userEvent.click(canvas.getByRole("button", { name: "Zitrone" }));
        await expect(args.onChange).toHaveBeenLastCalledWith(expect.any(Array),
            { status: ["Abgeschlossen"], taste: ["Minze"] });
    },
};

export const Validation: Story = {
    args: { FilterSettings: [
        { ...settings[0], disabled: true },
        { ...settings[1], hidden: true },
        { ...settings[5], error: "Bitte ein anderes Lieferdatum auswählen." },
        { ...settings[6], label: "Only show products currently available for delivery in your region" },
    ] },
};

export const Keyboard: Story = {
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        const lemon = canvas.getByRole("button", { name: "Zitrone" });
        lemon.focus();
        await userEvent.keyboard(" ");
        await expect(lemon).toHaveAttribute("aria-pressed", "false");
        const available = canvas.getByRole("checkbox", { name: "Nur verfügbare Artikel" });
        available.focus();
        await userEvent.keyboard(" ");
        await expect(available).not.toBeChecked();
        await expect(args.onChange).toHaveBeenLastCalledWith(expect.any(Array),
            expect.objectContaining({ taste: ["Minze"], available: false }));
    },
};
