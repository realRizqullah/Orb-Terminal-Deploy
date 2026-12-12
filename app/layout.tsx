import type { Metadata } from "next";
import "./styles/globals.css";
import "./styles/palette.css";
import "../features/chat/chat.css";
import "../features/model-settings/model-settings.css";
import "../features/dialogs/confirmation.css";
import "./styles/victoria.css";
import "./styles/soft-surfaces.css";
import "./styles/startup.css";
import "../features/chat/chat-presentation.css";
import "./styles/worldview.css";
import "./styles/typography.css";
import "./styles/knowledge-content.css";
import "./styles/backend-identity.css";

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
