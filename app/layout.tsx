import type { Metadata } from "next";
import "./globals.css";
import "./palette.css";
import "../features/chat/chat.css";
import "../features/model-settings/model-settings.css";
import "../features/dialogs/confirmation.css";
import "./victoria.css";
import "./soft-surfaces.css";
import "./startup.css";
import "../features/chat/chat-presentation.css";
import "./worldview.css";
import "./typography.css";
import "./knowledge-content.css";
import "./backend-identity.css";

export const metadata: Metadata = {
  title: "ORB Terminal - 1.0.0 Alpha",
  description:
    "Orbistry — your knowledge, context and conversations in one workspace.",
  icons: {
    icon: "./icons/app-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
