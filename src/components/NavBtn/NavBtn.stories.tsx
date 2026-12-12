import type { Meta, StoryObj } from "@storybook/tanstack-react";

import { NavBtn } from "./NavBtn";

const meta = {
  component: NavBtn,
  title: "Custom NavBtn",
  tags: ["autodocs"],
  excludeStories: /.*Data$/,
} satisfies Meta<typeof NavBtn>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "01 HOME" },
};

export const Active: Story = {
  args: { children: "01 HOME", active: "active" },
};
