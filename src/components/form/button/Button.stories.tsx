import type { Meta, StoryObj } from "@storybook/react-vite";
import Button from "./Button";

const meta = {
    title: "Form/Button",
    component: Button,
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component: `
Der Button verwendet ausschliesslich semantic Design Tokens.
        `,
            },
        },
    },
    tags: ["autodocs"],
    argTypes: {
        buttonType: {
            control: "select",
            options: ["primary", "secondary"],
        },
        variant: {
            control: "select",
            options: ["default", "glassy"],
        },
        disabled: {
            control: "boolean"
        },
        label: {
            control: "text"
        },
        colorToken: {
            control: "select",
            options: [
                "--color-juice-sugarcane",
                "--color-juice-tamarind",
                "--color-juice-guava",
                "--color-juice-icetea",
                "--color-text-light",
                "--color-text-dark",
            ]
        }
    }
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        label: "In den Warenkorb",
        buttonType: "primary",
        variant: "default",
        colorToken: "--color-juice-sugarcane"
    }
};

export const Secondary: Story = {
    args: {
        label: "Mehr erfahren",
        buttonType: "secondary",
        variant: "default",
    },
    decorators: [
        (Story) => (
            <div style={{ backgroundColor: "#ffffff", padding: "2rem" }}>
                <Story />
            </div>
        )
    ]
};

export const Disabled: Story = {
    args: {
        label: "Nicht verfügbar",
        buttonType: "primary",
        disabled: true
    }
};

export const GlassyPrimary: Story = {
    args: {
        label: "Mehr erfahren",
        buttonType: "primary",
        variant: "glassy",
    },
    decorators: [
        (Story) => (
            <div style={{ backgroundColor: "var(--color-juice-sugarcane)", padding: "2rem" }}>
                <Story />
            </div>
        )
    ]
};

export const GlassySecondary: Story = {
    ...GlassyPrimary,
    args: {
        ...GlassyPrimary.args,
        buttonType: "secondary",
    },
};

export const Icon: Story = {
    args: {
        label: "Nicht verfügbar",
        buttonType: "primary",
        variant: "default",
        disabled: false,
        colorToken: "--color-juice-tamarind",
        icon: (
            <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                aria-hidden="true"
            >
                <path
                    d="M6 6h15l-1.5 9h-12L6 6Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                />
                <path
                    d="M6 6 5.3 3H3"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
                <circle cx="9" cy="20" r="1.5" fill="currentColor" />
                <circle cx="17" cy="20" r="1.5" fill="currentColor" />
            </svg>
        ),
    }
};
