import type { Metadata } from "next";
import Client from "./Client";
export const metadata: Metadata = { title: "Sign PDF – sh4lu-z Tools", description: "Draw your signature and embed it anywhere on a PDF page." };
export default function Page() { return <Client />; }
