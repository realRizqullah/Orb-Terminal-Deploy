import type { AiBridge } from "./ai";
import type { WorldViewBridge } from "./worldview";
export type * from "./ai";

export type VaultEntry = {
  kind: "file" | "folder";
  name: string;
  relativePath: string;
  extension?: string;
  readable?: boolean;
  sizeBytes?: number;
  pdf?: {
    textStatus: "ready" | "empty" | "error" | "too-large";
    pageCount: number | null;
  };
  children?: VaultEntry[];
};

export type VaultSnapshot = {
  status: "ready" | "missing" | "unavailable";
  rootPath: string;
  entries: VaultEntry[];
  totalFiles: number;
  totalDirectories: number;
  lastScannedAt: string | null;
  issues: VaultIssue[];
  message?: string;
};

export type VaultIssue = {
  relativePath: string;
  message: string;
};

export type VaultFile = {
  name: string;
  relativePath: string;
  extension: ".md" | ".markdown" | ".csv" | ".png" | ".jpg" | ".jpeg";
  content: string;
  image?: { dataUrl: string; textStatus: "ready" | "empty"; language?: string };
};

export type VaultPdfFile = {
  name: string;
  relativePath: string;
  size: number;
  data: Uint8Array;
  textStatus?: "ready" | "empty" | "error" | "too-large";
  pageCount?: number | null;
  textError?: string;
};

export type VaultSearchResult = {
  relativePath: string;
  name: string;
  matchCount: number;
  excerpt: string;
};

declare global {
  interface Window {
    orbistryDesktop?: {
      apiVersion: number;
      platform: string;
      worldview: WorldViewBridge;
      vault: {
        getSnapshot: () => Promise<VaultSnapshot>;
        rescan: () => Promise<VaultSnapshot>;
        selectFolder: () => Promise<VaultSnapshot | null>;
        read: (relativePath: string) => Promise<VaultFile>;
        saveMarkdown: (input: {
          vaultPath: string;
          relativePath: string;
          content: string;
          originalContent: string;
        }) => Promise<VaultFile>;
        readPdf: (relativePath: string) => Promise<VaultPdfFile>;
        search: (query: string) => Promise<VaultSearchResult[]>;
      };
      ai: AiBridge;
    };
  }
}

export {};
