# @youram470-art/grokimagine15-ai

JSR TypeScript metadata package for [grokimagine15.ai](https://grokimagine15.ai).

This package exposes typed metadata for Grok Imagine 1.5, including homepage, documentation URL, source repository, local content path, and Next.js app path. It is designed for Deno, Node.js, Bun, Cloudflare Workers, and other ESM-capable JavaScript runtimes.

## Install

```bash
npx jsr add @youram470-art/grokimagine15-ai
```

## Usage

```ts
import { getSiteInfo, hello, metadata } from "@youram470-art/grokimagine15-ai";

console.log(hello());
console.log(metadata.homepage);
console.log(getSiteInfo());
```

## Links

- Website: https://grokimagine15.ai
- Source: https://github.com/youram470-art/grokimagine15-ai-jsr
- JSR: https://jsr.io/@youram470-art/grokimagine15-ai

## License

MIT
