import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { TabNavigation, type TabNavigationProps } from "./tab-navigation";

const tabs = [
    { key: "account", label: "Benutzerkonto" },
    { key: "orders", label: "Bestellungen" },
    { key: "notifications", label: "Notifikationen" },
    { key: "logs", label: "ActionLogs" },
];

function Example(props: TabNavigationProps) {
    const [activeKey, setActiveKey] = useState(props.activeKey);
    return (
        <>
            <TabNavigation {...props} activeKey={activeKey} onTabChange={key => {
                setActiveKey(key);
                props.onTabChange(key);
            }} />
            {props.tabs.map(tab => (
                <section
                    key={tab.key}
                    id={`${props.id}-panel-${tab.key}`}
                    aria-labelledby={`${props.id}-tab-${tab.key}`}
                    role="tabpanel"
                    hidden={tab.key !== activeKey}
                    tabIndex={0}
                >
                    <h2>{tab.label}</h2>
                </section>
            ))}
        </>
    );
}

const meta = {
    title: "Components/TabNavigation",
    component: TabNavigation,
    tags: ["autodocs"],
    args: { id: "detail", label: "Benutzerdetail-Navigation", tabs, activeKey: "account", onTabChange: fn() },
    render: args => <Example key={args.activeKey} {...args} />,
} satisfies Meta<typeof TabNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Keyboard: Story = {
    args: {
        id: "keyboard",
        tabs: tabs.map(tab => ({ ...tab, disabled: tab.key === "orders" })),
    },
    play: async ({ canvas, userEvent }) => {
        const first = canvas.getByRole("tab", { name: "Benutzerkonto" });
        await userEvent.click(first);
        await userEvent.keyboard("{ArrowRight}");
        await expect(canvas.getByRole("tab", { name: "Notifikationen" })).toHaveFocus();
        await expect(canvas.getByRole("tabpanel")).toHaveAccessibleName("Notifikationen");
        await userEvent.keyboard("{End}{ArrowRight}");
        await expect(first).toHaveFocus();
        await userEvent.keyboard("{ArrowLeft}{Home}");
        await expect(first).toHaveAttribute("aria-selected", "true");
    },
};
