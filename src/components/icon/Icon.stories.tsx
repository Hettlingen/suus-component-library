import type {Meta, StoryObj} from "@storybook/react-vite";
import Icon from "./icon";

import { NotificationIcon } from "../icons";

const meta = {
    title: "Components/Icon",
    component: Icon,
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    argTypes: {
        icon: {
            control: false,
        },
        badgeCount: {
            control: "number",
        },
        size: {
            control: "number",
        },
        badgeColor: {
            control: "color",
        },
    },
    args: {
        icon: <NotificationIcon />,
        size: 32,
    },
} satisfies Meta<typeof Icon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithBadge: Story = {
    args: {
        badgeCount: 3,
    },
};

export const WithBadgeAndHighBadgeCount: Story = {
    args: {
        badgeCount: 200,
    },
};

export const CustomBadgeColor: Story = {
    args: {
        badgeCount: 7,
        badgeColor: "#ff5f5f",
    },
};

export const Large: Story = {
    args: {
        size: 56,
        badgeCount: 2,
    },
};
