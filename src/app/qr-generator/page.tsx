import type { Metadata } from "next";
import Client from "./Client";
export const metadata: Metadata = {
  title: "QR Code Generator — Create QR Codes Free Online | sh4lu-z Tools",
  description: "Generate QR codes for URLs, text, and contacts instantly. Free, browser-only, no signup.",
};
export default function Page() { return <Client />; }
