import React from "react";
import type { Preview } from "@storybook/nextjs-vite";
import { NuqsTestingAdapter } from "nuqs/adapters/testing";
import "../src/app/globals.css";

const preview: Preview = {
  decorators: [
    (Story) => (
      <NuqsTestingAdapter>
        <Story />
      </NuqsTestingAdapter>
    ),
  ],
  parameters: {
    backgrounds: {
      options: {
        light: { name: "Light", value: "#f7f7f5" },
        dark: { name: "Dark", value: "#111214" },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "fullscreen",
  },
};

export default preview;
