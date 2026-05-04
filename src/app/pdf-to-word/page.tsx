import type { Metadata } from "next";
import Client from "./Client";
export const metadata: Metadata = { title: "PDF to Word – sh4lu-z Tools", description: "Convert PDF to editable Word (.docx) document in your browser." };
export default function Page() { return <Client />; }
