import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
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

export const Label: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("01")).toBeVisible();
    await expect(canvas.getByText("RESIDENTS")).toBeVisible();
  },
};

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

export const DarkSurface: Story = {
  parameters: {
    backgrounds: { default: "dark" },
  },
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        padding: 24,
        background: "#111214",
        color: "#f7f7f5",
      }}
    >
      <div className="system-footer" style={{ minHeight: 0, padding: 0 }}>
        <Wordmark />
      </div>
      <SectionLabel index="04">RUNTIME / EVENTS</SectionLabel>
      <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#f7f7f5" }}>
        <XIcon size={18} />
        <GitHubIcon size={18} />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("RUNTIME / EVENTS")).toBeVisible();
  },
};
