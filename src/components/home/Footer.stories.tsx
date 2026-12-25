import type { Meta, StoryObj } from "@storybook/nextjs-vite";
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

export const English: Story = {};

export const Korean: Story = {
  args: {
    lang: "ko",
  },
};
