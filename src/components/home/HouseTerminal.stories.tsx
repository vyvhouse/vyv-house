import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fireEvent, within } from "storybook/test";
import { HouseTerminal } from "./HouseTerminal";

const meta = {
  title: "Home/HouseTerminal",
  component: HouseTerminal,
  tags: ["autodocs"],
  parameters: {
    backgrounds: { default: "dark" },
    layout: "padded",
  },
  decorators: [
    (Story) => (
      <div style={{ background: "#111214", padding: 32, maxWidth: 560 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    residentCount: 7,
  },
} satisfies Meta<typeof HouseTerminal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DarkConsole: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("07 active")).toBeVisible();
    await expect(canvas.getByText("seoul, kr")).toBeVisible();

    const stage = canvasElement.querySelector<HTMLElement>(".terminal-stage");
    await expect(stage).not.toBeNull();
    if (stage) {
      fireEvent.pointerMove(stage, { clientX: 200, clientY: 120 });
      fireEvent.pointerLeave(stage);
      await expect(stage.style.getPropertyValue("--terminal-rx")).toBe("0deg");
      await expect(stage.style.getPropertyValue("--terminal-ry")).toBe("0deg");
    }
  },
};
