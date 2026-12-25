import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HousePrinciples } from "./HousePrinciples";

const meta = {
  title: "Home/HousePrinciples",
  component: HousePrinciples,
  tags: ["autodocs"],
  args: {
    lang: "en",
  },
} satisfies Meta<typeof HousePrinciples>;

export default meta;
type Story = StoryObj<typeof meta>;

export const English: Story = {};

export const Korean: Story = {
  args: {
    lang: "ko",
  },
};
