import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import { HousePrinciples } from "./HousePrinciples";

const meta = {
  title: "Home/HousePrinciples",
  component: HousePrinciples,
  tags: ["autodocs"],
  parameters: {
    backgrounds: { default: "dark" },
  },
  args: {
    lang: "en",
  },
} satisfies Meta<typeof HousePrinciples>;

export default meta;
type Story = StoryObj<typeof meta>;

export const English: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("HOUSE_PROTOCOL")).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(5);
  },
};

export const Korean: Story = {
  args: {
    lang: "ko",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("작업 가까이에서 살아갑니다")).toBeVisible();
  },
};
