import type { Meta, StoryObj } from "@storybook/tanstack-react";

import Button from "./Button";

const meta = {
  component: Button,
  title: "Custom Button",
  tags: ["autodocs"],
  excludeStories: /.*Data$/,
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "Default Button" },
};

export const Outline: Story = {
  args: { variant: "outline", orient: "left", children: "Outline Button" },
};

export const defaultRight: Story = {
  args: { orient: "right", children: "Primary Button" },
};

export const outlineRight: Story = {
  args: { variant: "outline", orient: "right", children: "Outline Button" },
};
