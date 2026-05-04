import type { Metadata } from "next";
import Client from "./Client";
export const metadata: Metadata = { title: "Flatten PDF – sh4lu-z Tools", description: "Flatten form fields and annotations into the page permanently." };
export default function Page() { return <Client />; }
