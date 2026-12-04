import { defineConfig } from "cf/config";

// 静的アセットのみの Worker（vite build の出力 dist/ をそのまま配信）
export default defineConfig({
  worker: {
    name: "pokefuta-tracker",
    compatibilityDate: "2026-10-25",
    // 独自ドメイン（DNS レコードと証明書は Cloudflare が自動で作成する）
    domains: ["pokefuta.solclarus.me"],
    // 公開は独自ドメインのみ（*.workers.dev とプレビュー URL は無効）
    workersDev: false,
    previewUrls: false,
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
});
