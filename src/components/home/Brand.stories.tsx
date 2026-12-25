import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { GitHubIcon, SectionLabel, Wordmark, XIcon } from "./Brand";

const meta = {
  title: "Home/Brand",
  component: SectionLabel,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  args: {
    index: "01",
    children: "RESIDENTS",
  },
} satisfies Meta<typeof SectionLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Label: Story = {};

export const IdentityTokens: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, padding: 24 }}>
      <Wordmark />
      <SectionLabel index="02">HOUSE PROTOCOL</SectionLabel>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <XIcon size={18} />
        <GitHubIcon size={18} />
      </div>
    </div>
  ),
};
