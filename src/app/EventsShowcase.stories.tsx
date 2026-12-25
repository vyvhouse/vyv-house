import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import type { CalendarEvent } from "@/types/event";
import { EventsShowcase } from "./EventsShowcase";

const sampleUpcoming: CalendarEvent[] = [
  {
    id: "evt-demo-night",
    name: "VYV Demo Dinner #14",
    startAt: "2026-12-29T10:30:00Z",
    url: "https://lu.ma/vyv-demo-14",
    coverUrl: "/photos/house-dinner.webp",
    location: "VYV House, Seoul",
    hosts: ["Simon Kim", "Woonggi Min"],
  },
  {
    id: "evt-research-jam",
    name: "Late-Night Systems & Agents Jam",
    startAt: "2027-01-03T12:00:00Z",
    url: "https://lu.ma/vyv-agents-jam",
    coverUrl: "/photos/house-session.webp",
    location: "VYV House, Seoul",
    hosts: ["Jeonghwan Park"],
  },
];

const samplePast: CalendarEvent[] = [
  {
    id: "evt-past-sprint",
    name: "Winter Resident Sprint",
    startAt: "2026-11-18T11:00:00Z",
    url: "https://lu.ma/vyv-winter-sprint",
    coverUrl: "/photos/house-studio.webp",
    location: "VYV House, Seoul",
    hosts: ["Lukas Lee", "Chanyoung Park"],
  },
];

const meta = {
  title: "Home/EventsShowcase",
  component: EventsShowcase,
  tags: ["autodocs"],
  parameters: {
    backgrounds: { default: "dark" },
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <section
        className="system-section events-section"
        data-surface="dark"
        style={{ background: "#111214", color: "#f7f7f5" }}
      >
        <Story />
      </section>
    ),
  ],
  args: {
    lang: "en",
    defaultMode: "upcoming",
    upcomingEvents: sampleUpcoming,
    pastEvents: samplePast,
    loading: false,
  },
} satisfies Meta<typeof EventsShowcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DarkUpcomingAndTabSwitch: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const upcomingTab = canvas.getByRole("tab", { name: /Upcoming/i });
    const pastTab = canvas.getByRole("tab", { name: /Past/i });

    await expect(upcomingTab).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByText("VYV Demo Dinner #14")).toBeVisible();

    await userEvent.click(pastTab);
    await expect(pastTab).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByText("Winter Resident Sprint")).toBeVisible();

    await userEvent.click(upcomingTab);
    await expect(upcomingTab).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByText("VYV Demo Dinner #14")).toBeVisible();
  },
};

export const EmptyUpcoming: Story = {
  args: {
    defaultMode: "upcoming",
    upcomingEvents: [],
    pastEvents: samplePast,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("QUEUE_000")).toBeVisible();
    await expect(canvas.getByText("No upcoming events")).toBeVisible();
  },
};

export const EmptyPast: Story = {
  args: {
    defaultMode: "past",
    upcomingEvents: [],
    pastEvents: [],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("No past events yet")).toBeVisible();
  },
};

export const LoadingState: Story = {
  args: {
    loading: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const status = canvas.getByRole("status", { name: /Loading events/i });
    await expect(status).toHaveAttribute("aria-busy", "true");
  },
};

export const Korean: Story = {
  args: {
    lang: "ko",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("tab", { name: /예정된 이벤트/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  },
};
