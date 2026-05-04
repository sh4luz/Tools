import type { Metadata } from "next";
import Client from "./Client";

export const metadata: Metadata = {
  title: "Python Playground — Run Python in Browser | sh4lu-z Tools",
  description:
    "Execute Python code right in your browser. No install, no server — completely private.",
};

export default function Page() {
  return <Client />;
}
