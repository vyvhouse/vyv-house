import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import { ContactAndFooter } from "./Footer";

const meta = {
  title: "Home/ContactAndFooter",
  component: ContactAndFooter,
  tags: ["autodocs"],
  args: {
    lang: "en",
  },
} satisfies Meta<typeof ContactAndFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const English: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", { name: /hello@vyv\.house/i })).toBeVisible();
    await expect(canvas.getByRole("link", { name: /GitHub/i })).toBeVisible();
  },
};

export const Korean: Story = {
  args: {
    lang: "ko",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("여기서 시작하세요.")).toBeVisible();
  },
};
