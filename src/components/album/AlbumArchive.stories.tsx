import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import type { AlbumPhoto } from "@/data/album";
import { AlbumArchive } from "./AlbumArchive";

const samplePhotos: AlbumPhoto[] = [
  {
    id: "img_7750",
    src: "/photos/house-dinner.webp",
    width: 1200,
    height: 1600,
    capturedAt: "2026-07-12T16:53:30Z",
  },
  {
    id: "img_7512",
    src: "/photos/house-session.webp",
    width: 1200,
    height: 1600,
    capturedAt: "2026-06-29T00:26:56Z",
  },
  {
    id: "img_6860",
    src: "/photos/house-studio.webp",
    width: 1200,
    height: 1600,
    capturedAt: "2026-05-29T17:08:24Z",
  },
];

const meta = {
  title: "Album/AlbumArchive",
  component: AlbumArchive,
  tags: ["autodocs"],
  args: {
    photos: samplePhotos,
    lang: "en",
    loading: false,
  },
} satisfies Meta<typeof AlbumArchive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultWithMonthFilter: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const allTab = canvas.getByRole("tab", { name: /All/i });
    const juneTab = canvas.getByRole("tab", { name: /Jun 2026/i });

    await expect(allTab).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByText("July 2026")).toBeVisible();
    await expect(canvas.getByText("June 2026")).toBeVisible();

    await userEvent.click(juneTab);
    await expect(juneTab).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByText("June 2026")).toBeVisible();
    await expect(canvas.queryByText("July 2026")).not.toBeInTheDocument();

    await userEvent.click(allTab);
    await expect(allTab).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByText("July 2026")).toBeVisible();
  },
};

export const EmptyState: Story = {
  args: {
    photos: [],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("ARCHIVE_000")).toBeVisible();
    await expect(canvas.getByText("No photographs yet")).toBeVisible();
  },
};

export const LoadingState: Story = {
  args: {
    loading: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("status", { name: /Loading album/i })).toHaveAttribute(
      "aria-busy",
      "true",
    );
  },
};
