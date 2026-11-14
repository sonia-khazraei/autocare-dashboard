import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/charts/styles.css";
import "@mantine/notifications/styles.css";

import { RouterProvider } from "@tanstack/react-router";
import { MantineProvider } from "@mantine/core";
import { router } from "./router";
import { ModalsProvider } from "@mantine/modals";
import { SeedDatabase } from "./lib/Util";
import { Notifications } from "@mantine/notifications";

/// <reference types="vite-plugin-pwa/client" />
import { registerSW } from "virtual:pwa-register";

registerSW({ immediate: true });

SeedDatabase();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MantineProvider theme={{ focusRing: "never" }}>
      <Notifications />
      <ModalsProvider>
        <RouterProvider router={router} />
      </ModalsProvider>
    </MantineProvider>
  </StrictMode>,
);
