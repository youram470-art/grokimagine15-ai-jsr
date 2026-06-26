/** Metadata for grokimagine15.ai.
 *
 * @module
 */
export interface SiteInfo {
  name: string;
  domain: string;
  homepage: string;
  documentation: string;
  packageName: string;
  repository: string;
  localRepository: string;
  contentPath: string;
  appPath: string;
  focus: string;
}

export const metadata: SiteInfo = {
  name: "Grok Imagine 1.5",
  domain: "grokimagine15.ai",
  homepage: "https://grokimagine15.ai",
  documentation: "https://grokimagine15.ai/docs",
  packageName: "@youram470-art/grokimagine15-ai",
  repository: "https://github.com/youram470-art/grokimagine15-ai-jsr",
  localRepository: "/Users/mac/Documents/code/grokimagine15/grok15cf",
  contentPath: "content",
  appPath: "src/app",
  focus: "Grok Imagine 1.5 image generation, AI visual creation, and site publishing workflows",
};

export function hello(): string {
  return "hello from grokimagine15.ai";
}

export function getSiteInfo(): SiteInfo {
  return { ...metadata };
}
