import { SIAMESE_CAT_DEV_CATEGORY, getAllPosts, getPostsByCategory } from "./lib/blogStore";
import { getAllThaiPosts } from "./lib/thBlogPosts";
import { viBlogPosts } from "./lib/viBlogPosts";
import { videoToolSlugs } from "./lib/videoToolSlugs";
import { cryptoEssayDate, cryptoEssayIndexableLocales, cryptoEssayPaths } from "./lib/cryptoEssay";

export const revalidate = 3600;

const ORIGIN = "https://www.djai.academy";
const STATIC_LAST_MODIFIED = new Date("2026-07-30T00:00:00.000Z");
const COURSE_LAST_MODIFIED = new Date("2026-08-23T00:00:00.000Z");
const SIAMESE_COURSES_LAST_MODIFIED = new Date("2026-08-17T00:00:00.000Z");
const VIETNAMESE_LAST_MODIFIED = new Date("2026-08-12T00:00:00.000Z");
const VIDEO_TOOLS_LAST_MODIFIED = new Date("2026-08-09T00:00:00.000Z");
const CAM_PDF_PRIVACY_LAST_MODIFIED = new Date("2026-09-06T00:00:00.000Z");
const CAM_PDF_PRODUCT_LAST_MODIFIED = new Date("2026-09-06T00:00:00.000Z");
const CAM_PDF_TERMS_LAST_MODIFIED = new Date("2026-09-06T00:00:00.000Z");
const CAM_PDF_GUIDES_LAST_MODIFIED = new Date("2026-09-09T00:00:00.000Z");
const QUALITY_REPAIR_LAST_MODIFIED = new Date("2026-12-10T00:00:00.000Z");
const QUALITY_REPAIR_PATHS = new Set([
  "/tools/video-to-text/", "/tools/video-to-text/en/",
  ...["", "en/", "vi/"].map(locale => `/tools/resizeimg/passport-photo-resizer/${locale}`),
  "/Cam_PDF_Scan_Signer_QR-Gen/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/remove-camscanner-watermark-free/",
  ...["th", "vi", "zh-cn", "zh-tw"].map(locale => `/Cam_PDF_Scan_Signer_QR-Gen/guides/${locale}/remove-camscanner-watermark-free/`),
  ...["", "url-qr-code-generator/", "wifi-qr-code-generator/", "vcard-qr-code-generator/", "text-qr-code-generator/", "email-qr-code-generator/", "whatsapp-qr-code-generator/", "qr-code-generator-with-logo/"].flatMap(tool => ["", "en/", "vi/"].map(locale => `/tools/qrgen/${tool}${locale}`))
]);
const MASTERCLASS_LAST_MODIFIED = new Date("2026-12-10T00:00:00.000Z");
const MASTERCLASS_PATHS = new Set(["/course/", "/course/en/", "/course/vi/", "/course/detail/", "/course/detail/en/", "/course/detail/vi/"]);
const TOOL_HELP_LAST_MODIFIED = new Date("2026-10-26T00:00:00.000Z");
const WEBSITE_PRIVACY_LAST_MODIFIED = new Date("2026-10-26T00:00:00.000Z");
const SEO_GROWTH_LAST_MODIFIED = new Date("2026-09-02T00:00:00.000Z");
// The background-removal tool was rebuilt on its own first-party engine and
// its pages rewritten. Dated separately so the other static pages keep an
// honest lastModified rather than all claiming to have changed.
const BACKGROUND_REMOVAL_LAST_MODIFIED = new Date("2026-08-07T00:00:00.000Z");
const BACKGROUND_REMOVAL_PATHS = new Set([
  "/tools/resizeimg/remove-background-image/",
  "/tools/resizeimg/remove-background-image/en/",
  "/tools/resizeimg/remove-background-image/vi/"
]);

const corePaths = [
  "/", "/en/", "/vi/", "/portfolio/", "/portfolio/en/", "/portfolio/vi/", "/development/", "/development/en/", "/development/vi/", "/web_promo/", "/web_promo/vi/",
  "/service/", "/service/en/", "/service/vi/", "/privacy/", "/privacy/en/", "/privacy/vi/", "/tools/", "/tools/en/", "/tools/vi/", "/tools/qrgen/", "/tools/qrgen/en/",
  "/tools/seo-screaming-toad/", "/tools/seo-screaming-toad/en/",
  "/course/", "/course/en/", "/course/vi/", "/course/detail/", "/course/detail/en/", "/course/detail/vi/", "/siamese_cat/",
  "/tools/video-to-text/", "/tools/video-to-text/en/",
  "/siamese_cat/en/", "/siamese_cat/dev/", "/siamese_cat/dev/en/", "/siamese_cat/dev/blog/",
  "/siamese_cat/dev/blog/en/", "/blog/", "/blog/en/", "/blog/vi/", "/Cam_PDF_Scan_Signer_QR-Gen/",
  "/Cam_PDF_Scan_Signer_QR-Gen/privacy/", "/Cam_PDF_Scan_Signer_QR-Gen/terms/",
  "/Cam_PDF_Scan_Signer_QR-Gen/delete-account/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/remove-camscanner-watermark-free/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/scan-multiple-pages-to-pdf-android/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/share-pdf-with-qr-code/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/scan-sign-send-pdf-android/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/th/scan-multiple-pages-to-pdf-android/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/th/share-pdf-with-qr-code/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/th/scan-sign-send-pdf-android/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/vi/scan-multiple-pages-to-pdf-android/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/vi/share-pdf-with-qr-code/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/vi/scan-sign-send-pdf-android/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/zh-cn/scan-multiple-pages-to-pdf-android/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/zh-cn/share-pdf-with-qr-code/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/zh-cn/scan-sign-send-pdf-android/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/zh-tw/scan-multiple-pages-to-pdf-android/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/zh-tw/share-pdf-with-qr-code/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/zh-tw/scan-sign-send-pdf-android/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/th/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/th/remove-camscanner-watermark-free/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/vi/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/vi/remove-camscanner-watermark-free/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/zh-cn/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/zh-cn/remove-camscanner-watermark-free/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/zh-tw/",
  "/Cam_PDF_Scan_Signer_QR-Gen/guides/zh-tw/remove-camscanner-watermark-free/"
];

const imageTools = [
  "jpg-to-png", "png-to-jpg", "jpg-to-webp", "png-to-webp", "webp-to-jpg", "webp-to-png",
  "compress-image", "resize-image", "image-to-100kb", "image-to-500kb", "heic-to-jpg",
  "remove-image-metadata", "remove-background-image", "resize-image-to-200kb", "avif-to-jpg",
  "avif-to-png", "passport-photo-resizer"
];

const qrTools = [
  "url-qr-code-generator", "wifi-qr-code-generator", "vcard-qr-code-generator",
  "text-qr-code-generator", "email-qr-code-generator", "whatsapp-qr-code-generator",
  "qr-code-generator-with-logo"
];

const pdfTools = [
  "merge-pdf", "split-pdf", "compress-pdf", "images-to-pdf", "pdf-to-images", "rotate-pdf",
  "watermark-pdf", "protect-pdf", "organize-pdf", "add-page-numbers", "remove-pdf-metadata",
  "jpg-to-pdf", "pdf-to-jpg", "png-to-pdf", "webp-to-pdf", "pdf-to-png",
  "extract-pdf-pages", "delete-pages-from-pdf", "reorder-pdf-pages"
];
const pdfVietnameseTools = [
  "merge-pdf", "split-pdf", "compress-pdf", "images-to-pdf", "pdf-to-images", "rotate-pdf",
  "watermark-pdf", "protect-pdf", "organize-pdf", "add-page-numbers", "remove-pdf-metadata"
];

const mediaTools = [
  "mp3-to-wav", "wav-to-mp3", "m4a-to-mp3", "mp4-to-mp3", "extract-audio-from-video",
  ...videoToolSlugs
];

const VIDEO_TOOL_PATHS = new Set(videoToolSlugs.flatMap((slug) => [
  `/tools/media/${slug}/`,
  `/tools/media/${slug}/en/`
]));

const suiteTools = {
  document: ["docx-to-pdf", "docx-to-html", "docx-to-markdown", "docx-to-text", "pdf-to-text", "pdf-to-word", "ocr"],
  ai: ["token-counter", "pdf-to-ai-markdown", "context-optimizer", "rag-chunk-calculator", "prompt-packager"],
  spreadsheet: ["csv-to-json", "json-to-csv", "csv-cleaner", "merge-csv", "split-csv", "csv-to-xlsx", "xlsx-to-csv"]
};
const TOOL_HELP_PATHS = new Set([
  ...Object.entries(suiteTools).flatMap(([category, slugs]) => slugs
    .filter((slug) => slug !== "token-counter")
    .flatMap((slug) => ["", "en/", "vi/"].map((suffix) => `/tools/${category}/${slug}/${suffix}`))),
  "/tools/ai/token-counter/vi/"
]);
const brandTools = ["favicon-generator"];

function bilingual(base, slugs = []) {
  return [base, `${base}en/`, ...slugs.flatMap((slug) => [`${base}${slug}/`, `${base}${slug}/en/`])];
}

function multilingual(base, slugs = []) {
  return [
    base,
    `${base}en/`,
    `${base}vi/`,
    ...slugs.flatMap((slug) => [
      `${base}${slug}/`,
      `${base}${slug}/en/`,
      `${base}${slug}/vi/`
    ])
  ];
}

const staticPaths = [
  ...corePaths,
  ...multilingual("/tools/qrgen/", qrTools),
  ...multilingual("/tools/resizeimg/", imageTools),
  ...bilingual("/tools/PDFTools/", pdfTools),
  "/tools/PDFTools/vi/",
  ...pdfVietnameseTools.map((slug) => `/tools/PDFTools/${slug}/vi/`),
  ...bilingual("/tools/media/", mediaTools),
  ...Object.entries(suiteTools).flatMap(([category, slugs]) => multilingual(`/tools/${category}/`, slugs)),
  ...multilingual("/tools/brand/", brandTools)
];

const SEO_GROWTH_PREFIXES = [
  "/development/", "/service/", "/course/", "/siamese_cat/dev/course/",
  "/siamese_cat/dev/courses/", "/tools/qrgen/", "/tools/resizeimg/",
  "/tools/PDFTools/", "/tools/media/", "/tools/document/", "/tools/ai/",
  "/tools/spreadsheet/"
];

function isSeoGrowthRoute(path) {
  return path === "/Cam_PDF_Scan_Signer_QR-Gen/"
    || SEO_GROWTH_PREFIXES.some((prefix) => path.startsWith(prefix));
}

function entry(path, lastModified, changeFrequency = "monthly", priority = 0.7) {
  return { url: `${ORIGIN}${path}`, lastModified, changeFrequency, priority };
}

export default async function sitemap() {
  const [englishPosts, thaiPosts, englishSiameseDevPosts, thaiSiameseDevPosts] = await Promise.all([
    getAllPosts({ locale: "en" }),
    getAllThaiPosts(),
    getPostsByCategory(SIAMESE_CAT_DEV_CATEGORY, { locale: "en" }),
    getPostsByCategory(SIAMESE_CAT_DEV_CATEGORY, { locale: "th" })
  ]);

  const staticEntries = [...new Set(staticPaths)].map((path) => entry(
    path,
    QUALITY_REPAIR_PATHS.has(path)
      ? QUALITY_REPAIR_LAST_MODIFIED
      : path.startsWith("/Cam_PDF_Scan_Signer_QR-Gen/guides/")
      ? CAM_PDF_GUIDES_LAST_MODIFIED
      : path === "/Cam_PDF_Scan_Signer_QR-Gen/privacy/"
      ? CAM_PDF_PRIVACY_LAST_MODIFIED
      : ["/privacy/", "/privacy/en/", "/privacy/vi/"].includes(path)
      ? WEBSITE_PRIVACY_LAST_MODIFIED
      : path === "/Cam_PDF_Scan_Signer_QR-Gen/"
      ? CAM_PDF_PRODUCT_LAST_MODIFIED
      : path === "/Cam_PDF_Scan_Signer_QR-Gen/terms/"
      ? CAM_PDF_TERMS_LAST_MODIFIED
      : MASTERCLASS_PATHS.has(path)
      ? MASTERCLASS_LAST_MODIFIED
      : TOOL_HELP_PATHS.has(path)
      ? TOOL_HELP_LAST_MODIFIED
      : isSeoGrowthRoute(path)
      ? SEO_GROWTH_LAST_MODIFIED
      : BACKGROUND_REMOVAL_PATHS.has(path)
      ? BACKGROUND_REMOVAL_LAST_MODIFIED
      : VIDEO_TOOL_PATHS.has(path) ? VIDEO_TOOLS_LAST_MODIFIED
      : path.includes("/vi/") || path === "/vi/" ? VIETNAMESE_LAST_MODIFIED
      : path.startsWith("/siamese_cat/dev/courses/") ? SIAMESE_COURSES_LAST_MODIFIED
      : path.startsWith("/siamese_cat/dev/course/") ? COURSE_LAST_MODIFIED : STATIC_LAST_MODIFIED,
    ["/", "/en/", "/vi/"].includes(path) ? "weekly" : "monthly",
    ["/", "/en/", "/vi/"].includes(path) ? 1 : path.startsWith("/siamese_cat/dev/courses/") || path.startsWith("/siamese_cat/dev/course/") ? 0.9 : path.startsWith("/tools/") ? 0.8 : 0.7
  ));
  const articleEntries = [
    ...cryptoEssayIndexableLocales.map((locale) => entry(cryptoEssayPaths[locale], new Date(cryptoEssayDate), "monthly", 0.8)),
    ...englishPosts
      .filter((post) => post.categoryKey !== SIAMESE_CAT_DEV_CATEGORY)
      .map((post) => entry(`/blog/en/${post.slug}/`, post.updatedAt || post.publishedAt, "monthly", 0.8)),
    ...thaiPosts
      .filter((post) => post.categoryKey !== SIAMESE_CAT_DEV_CATEGORY)
      .map((post) => entry(`/blog/${post.slug}/`, post.updatedAt || post.publishedAt, "monthly", 0.8)),
    ...viBlogPosts.map((post) =>
      entry(`/blog/vi/${post.slug}/`, post.updatedAt || post.publishedAt, "monthly", 0.8)
    ),
    ...englishSiameseDevPosts.map((post) =>
      entry(`/siamese_cat/dev/blog/en/${post.slug}/`, post.updatedAt || post.publishedAt, "monthly", 0.8)
    ),
    ...thaiSiameseDevPosts.map((post) =>
      entry(`/siamese_cat/dev/blog/${post.slug}/`, post.updatedAt || post.publishedAt, "monthly", 0.8)
    )
  ];

  return [...new Map([...staticEntries, ...articleEntries].map((item) => [item.url, item])).values()];
}
