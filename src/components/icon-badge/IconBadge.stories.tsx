import styles from "../icons/icon-stories.module.css";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { NotificationIcon, ShoppingCartIcon } from "../icons";
import IconButton from "../form/icon-button/IconButton";
import { IconBadge } from "./icon-badge";

const meta = {
    title: "Components/IconBadge",
    component: IconBadge,
    parameters: { layout: "centered" },
    tags: ["autodocs"],
    args: { count: 3, children: <NotificationIcon className={styles.icon} /> },
    argTypes: { children: { control: false } },
} satisfies Meta<typeof IconBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { count: 0 } };
export const Maximum: Story = { args: { count: 99 } };
export const Overflow: Story = { args: { count: 100 } };
export const InButton: Story = {
    render: ({ count }) => (
        <IconButton
            label={`Warenkorb, ${count} Artikel`}
            icon={<IconBadge count={count}><ShoppingCartIcon /></IconBadge>}
        />
    ),
};
