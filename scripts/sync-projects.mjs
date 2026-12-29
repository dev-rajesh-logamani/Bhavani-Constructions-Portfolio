import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PROJECTS_DIR = path.join(ROOT, "public", "projects");
const OUTPUT_FILE = path.join(ROOT, "src", "data", "projects.generated.json");
const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function naturalSort(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

function titleCase(str) {
  return str
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function deriveDefaultsFromSlug(slug) {
  const match = slug.match(/^(\d{4})-(\d{2})(?:-(.+))?$/);
  if (match) {
    const [, year, monthNum, rest] = match;
    const mIdx = Math.max(0, Math.min(11, parseInt(monthNum, 10) - 1));
    const date = `${MONTH_NAMES[mIdx]} ${year}`;
    return {
      year,
      sortDate: `${year}-${monthNum}`,
      date,
      title: rest ? titleCase(rest) : `Project — ${date}`,
    };
  }
  const now = new Date();
  const year = String(now.getFullYear());
  const monthNum = String(now.getMonth() + 1).padStart(2, "0");
  return {
    year,
    sortDate: `${year}-${monthNum}`,
    date: `${MONTH_NAMES[now.getMonth()]} ${year}`,
    title: titleCase(slug),
  };
}

function parseDims(dims) {
  if (!dims || typeof dims !== "string") return {};
  const m = dims.match(/^(\d+)x(\d+)$/);
  if (!m) return {};
  return { width: parseInt(m[1], 10), height: parseInt(m[2], 10) };
}

function syncProjects() {
  if (!fs.existsSync(PROJECTS_DIR)) {
    fs.mkdirSync(PROJECTS_DIR, { recursive: true });
  }

  const entries = fs.readdirSync(PROJECTS_DIR, { withFileTypes: true });
  const projects = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    // Ignore template or hidden folders (e.g. _template, .git)
    if (entry.name.startsWith("_") || entry.name.startsWith(".")) continue;

    const slug = entry.name;
    const folderPath = path.join(PROJECTS_DIR, slug);
    const metaPath = path.join(folderPath, "project.json");

    let meta = {};
    if (fs.existsSync(metaPath)) {
      try {
        meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
      } catch (err) {
        console.warn(`[sync-projects] Invalid JSON in ${metaPath}: ${err.message}`);
      }
    }

    const files = fs
      .readdirSync(folderPath, { withFileTypes: true })
      .filter((f) => f.isFile() && IMAGE_EXTS.has(path.extname(f.name).toLowerCase()))
      .map((f) => f.name)
      .sort(naturalSort);

    if (files.length === 0) {
      console.warn(`[sync-projects] Skipping "${slug}" (no images found).`);
      continue;
    }

    const defaults = deriveDefaultsFromSlug(slug);
    const mediaMetaMap = meta.mediaMeta || {};

    const media = files.map((filename, idx) => {
      const m = mediaMetaMap[filename] || {};
      const parsedDims = parseDims(m.dims);
      return {
        id: `${slug}-${idx + 1}`,
        src: `/projects/${slug}/${filename}`,
        filename,
        type: m.type === "video" ? "video" : "photo",
        ...(m.duration ? { duration: m.duration } : {}),
        ...(m.captureDate ? { captureDate: m.captureDate } : {}),
        ...(m.uploader ? { uploader: m.uploader } : {}),
        ...(m.caption ? { caption: m.caption } : {}),
        ...(m.dims ? { dims: m.dims } : {}),
        ...parsedDims,
      };
    });

    const coverFilename =
      meta.cover && files.includes(meta.cover) ? meta.cover : files[0];

    const sortDate = meta.sortDate || defaults.sortDate;
    const year = meta.year || sortDate.slice(0, 4) || defaults.year;

    projects.push({
      slug,
      title: meta.title || defaults.title,
      ...(meta.titleTa ? { titleTa: meta.titleTa } : {}),
      date: meta.date || defaults.date,
      sortDate,
      year,
      location: meta.location || "Virapandianpatanam & Tiruchendur",
      ...(meta.locationTa ? { locationTa: meta.locationTa } : {}),
      category: meta.category || "Residential Construction",
      ...(meta.categoryTa ? { categoryTa: meta.categoryTa } : {}),
      status: meta.status || "Completed",
      ...(meta.statusTa ? { statusTa: meta.statusTa } : {}),
      summary:
        meta.summary ||
        `Site photos and progress captured during ${meta.date || defaults.date} by Bhavani Constructions.`,
      ...(meta.summaryTa ? { summaryTa: meta.summaryTa } : {}),
      featured: Boolean(meta.featured),
      cover: `/projects/${slug}/${coverFilename}`,
      mediaCount: media.length,
      media,
    });
  }

  // Sort newest first
  projects.sort((a, b) => {
    if (b.sortDate !== a.sortDate) return b.sortDate.localeCompare(a.sortDate);
    return a.slug.localeCompare(b.slug);
  });

  const outDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(projects, null, 2), "utf8");

  const totalMedia = projects.reduce((sum, p) => sum + p.mediaCount, 0);
  console.log(
    `[sync-projects] Generated ${projects.length} projects (${totalMedia} media items) -> src/data/projects.generated.json`
  );
}

syncProjects();
