import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const RAW_DIR =
  "C:\\Users\\lspra\\.gemini\\antigravity\\brain\\03fc1311-1c86-4dcc-9ef9-5adcab0afd3d\\scratch\\raw_maps";
const BATCH_FILES = [
  "step_60.json",
  "step_62.json",
  "step_64.json",
  "step_66.json",
  "step_68.json",
  "step_70.json",
  "step_72.json",
  "step_74.json",
  "step_76.json",
  "step_81.json",
  "step_83.json",
];

const PROJECTS_META = {
  "Nov 2026": {
    slug: "2026-11-recent-builds",
    title: "Recent Builds & Progress — Nov 2026",
    titleTa: "சமீபத்திய கட்டுமானப் பணிகள் — நவ 2026",
    date: "Nov 2026",
    sortDate: "2026-11",
    year: "2026",
    location: "Virapandianpatanam & Tiruchendur",
    locationTa: "வீரபாண்டியபட்டணம் & திருச்செந்தூர்",
    category: "Residential & Ongoing Sites",
    categoryTa: "குடியிருப்பு & நடைபெறும் பணிகள்",
    status: "Recent Upload",
    statusTa: "சமீபத்திய பதிவு",
    featured: true,
    summary:
      "Latest architectural 3D renders, completed interior halls, active masonry/foundation sites, and video walkthrough thumbnails including the Jeyapal Illam exterior.",
    summaryTa:
      "ஜெயபால் இல்லம் உள்ளிட்ட சமீபத்திய 3D முகப்பு வடிவமைப்புகள், உட்புற ஹால் வேலைப்பாடுகள் மற்றும் நடைபெற்று வரும் கட்டுமானப் பணிகளின் தொகுப்பு.",
  },
  "Oct 2022": {
    slug: "2022-10-office-and-sites",
    title: "Office Storefront & Sites — Oct 2022",
    titleTa: "அலுவலகம் மற்றும் தளங்கள் — அக் 2022",
    date: "Oct 2022",
    sortDate: "2022-10",
    year: "2022",
    location: "Kurinji Nagar, Virapandianpatanam",
    locationTa: "குறிஞ்சி நகர், வீரபாண்டியபட்டணம்",
    category: "Office & Site Updates",
    categoryTa: "அலுவலகம் & தளப் பதிவுகள்",
    status: "Completed",
    statusTa: "நிறைவுற்றது",
    featured: true,
    summary:
      "R. Bhavani Constructions office exterior in Virapandianpatanam alongside high-resolution residential site photography uploaded in October 2022.",
    summaryTa:
      "வீரபாண்டியபட்டணத்தில் உள்ள R. பவானி கன்ஸ்ட்ரக்ஷன்ஸ் அலுவலகம் மற்றும் அக்டோபர் 2022 தளப் புகைப்படங்கள்.",
  },
  "Jun 2022": {
    slug: "2022-06-project-updates",
    title: "Site Progress — Jun 2022",
    titleTa: "கட்டுமான முன்னேற்றம் — ஜூன் 2022",
    date: "Jun 2022",
    sortDate: "2022-06",
    year: "2022",
    location: "Virapandianpatanam Area",
    locationTa: "வீரபாண்டியபட்டணம் பகுதி",
    category: "Site Progress",
    categoryTa: "கட்டுமான முன்னேற்றம்",
    status: "Completed",
    statusTa: "நிறைவுற்றது",
    featured: false,
    summary: "Mid-2022 residential construction progress captures.",
    summaryTa: "ஜூன் 2022 கட்டுமானப் பணிகளின் புகைப்படப் பதிவுகள்.",
  },
  "May 2022": {
    slug: "2022-05-ranimaharajapuram-kurumbur",
    title: "Ranimaharajapuram & Kurumbur Sites — May 2022",
    titleTa: "ராணிமகாராஜபுரம் & குரும்பூர் தளங்கள் — மே 2022",
    date: "May 2022",
    sortDate: "2022-05",
    year: "2022",
    location: "Ranimaharajapuram & Kurumbur",
    locationTa: "ராணிமகாராஜபுரம் & குரும்பூர்",
    category: "Elevations & Basement Works",
    categoryTa: "முகப்பு வடிவமைப்பு & அடித்தளப் பணி",
    status: "Completed",
    statusTa: "நிறைவுற்றது",
    featured: true,
    summary:
      "Exterior elevation designs for the Ranimaharajapuram site and basement brickwork progress at the Kurumbur site.",
    summaryTa:
      "ராணிமகாராஜபுரம் தளத்தின் முகப்பு வடிவமைப்புகள் மற்றும் குரும்பூர் தளத்தின் அடித்தள செங்கல் கட்டுமானப் பணிகள்.",
  },
  "Apr 2022": {
    slug: "2022-04-residential-works",
    title: "Residential Site Works — Apr 2022",
    titleTa: "குடியிருப்பு கட்டுமானப் பணிகள் — ஏப் 2022",
    date: "Apr 2022",
    sortDate: "2022-04",
    year: "2022",
    location: "Tiruchendur Region",
    locationTa: "திருச்செந்தூர் பகுதி",
    category: "Residential Construction",
    categoryTa: "குடியிருப்பு கட்டுமானம்",
    status: "Completed",
    statusTa: "நிறைவுற்றது",
    featured: false,
    summary: "High-resolution residential construction site photography captured in April 2022.",
    summaryTa: "ஏப்ரல் 2022 இல் பதிவு செய்யப்பட்ட உயர்-தெளிவு குடியிருப்பு கட்டுமானப் புகைப்படங்கள்.",
  },
  "Mar 2022": {
    slug: "2022-03-designs-and-elevations",
    title: "Designs & Elevations — Mar 2022",
    titleTa: "வடிவமைப்புகள் & முகப்புகள் — மார் 2022",
    date: "Mar 2022",
    sortDate: "2022-03",
    year: "2022",
    location: "Virapandianpatanam & Surroundings",
    locationTa: "வீரபாண்டியபட்டணம் சுற்றுவட்டாரம்",
    category: "Architectural Designs",
    categoryTa: "கட்டிடக்கலை வடிவமைப்புகள்",
    status: "Completed",
    statusTa: "நிறைவுற்றது",
    featured: true,
    summary: "Curated square-format elevation concepts and completed residential designs.",
    summaryTa: "தேர்ந்தெடுக்கப்பட்ட முகப்பு வடிவமைப்புகள் மற்றும் நிறைவுற்ற இல்லத் திட்டங்கள்.",
  },
  "Feb 2022": {
    slug: "2022-02-dream-home-showcase",
    title: "Dream Home Showcase — Feb 2022",
    titleTa: "கனவு இல்லத் தொகுப்பு — பிப் 2022",
    date: "Feb 2022",
    sortDate: "2022-02",
    year: "2022",
    location: "Virapandianpatanam & Tiruchendur",
    locationTa: "வீரபாண்டியபட்டணம் & திருச்செந்தூர்",
    category: "Completed Homes",
    categoryTa: "நிறைவுற்ற இல்லங்கள்",
    status: "Completed",
    statusTa: "நிறைவுற்றது",
    featured: false,
    summary:
      "Affordable, high-quality residential builds showcased in February 2022 — \"உங்கள் கனவை நிஜமாக்கி தருகிறோம்.\"",
    summaryTa: "உங்கள் கனவை நிஜமாக்கி தருகிறோம் — தரமான மற்றும் நியாயமான விலையில் கட்டப்பட்ட இல்லங்கள்.",
  },
  "Jan 2022": {
    slug: "2022-01-new-year-projects",
    title: "Early 2022 Site Capture — Jan 2022",
    titleTa: "ஜனவரி 2022 தளப் பதிவுகள்",
    date: "Jan 2022",
    sortDate: "2022-01",
    year: "2022",
    location: "Virapandianpatanam",
    locationTa: "வீரபாண்டியபட்டணம்",
    category: "Site Photography",
    categoryTa: "தளப் புகைப்படங்கள்",
    status: "Completed",
    statusTa: "நிறைவுற்றது",
    featured: false,
    summary: "Wide-angle architectural site photography uploaded in January 2022.",
    summaryTa: "ஜனவரி 2022 இல் பதிவு செய்யப்பட்ட அகலக்கோண தளப் புகைப்படங்கள்.",
  },
  "Dec 2021": {
    slug: "2021-12-archive-collection",
    title: "Archive Collection — Dec 2021",
    titleTa: "முந்தைய பணிகள் தொகுப்பு — டிச 2021",
    date: "Dec 2021",
    sortDate: "2021-12",
    year: "2021",
    location: "Virapandianpatanam & Tiruchendur",
    locationTa: "வீரபாண்டியபட்டணம் & திருச்செந்தூர்",
    category: "Multi-Year Archive",
    categoryTa: "பல்லாண்டு பணிகள் தொகுப்பு",
    status: "Archive",
    statusTa: "தொகுப்பு",
    featured: false,
    summary:
      "Comprehensive archive of structural, roofing, masonry, plastering, and completed building photos spanning 2007 to 2021.",
    summaryTa:
      "2007 முதல் 2021 வரையிலான அஸ்திவாரம், செங்கல் கட்டுமானம், கூரைப் பணி மற்றும் நிறைவுற்ற கட்டிடங்களின் விரிவான தொகுப்பு.",
  },
};

const KNOWN_CAPTIONS = {
  73: "Elevations designs for Ranimaharajapuram site",
  84: "Basement brick work - kurumbur site",
  92: "Elevations designs for Ranimaharajapuram site",
  125: "Elevations designs for Ranimaharajapuram site",
  119: "We will build your dream home at affordable price, very high quality.",
  129: "உங்கள் கனவை நிஜமாக்கி தருகிறோம்.",
  138: "We will build your dream home at affordable price, very high quality.",
  1: "Jeyapal Illam — 3D architectural exterior render",
  2: "Completed 2-story residential house walkthrough (0:17)",
  3: "Modern residential elevation render",
  5: "Active construction site with masonry structure",
  6: "Foundation & plinth construction with rebar columns",
  7: "Completed interior hall with polished flooring & false ceiling",
  8: "Residential exterior plastering progress video (0:11)",
  10: "R. Bhavani Constructions office storefront",
};

function parseNav(nav = "") {
  const cleaned = nav.replace(//g, "").trim();
  const monthMatch = cleaned.match(/-\s*([A-Z][a-z]{2}\s+\d{4})/);
  const uploadMonth = monthMatch ? monthMatch[1] : null;
  let uploader = "Bhavani Constructions";
  if (cleaned.includes("Bala saravanan")) uploader = "Bala saravanan";
  const isVideo = /\bVideo\b/i.test(cleaned);
  return { uploadMonth, uploader, isVideo };
}

function upgradeGoogleUrl(url) {
  if (!url) return "";
  if (url.includes("googleusercontent.com")) {
    // Replace trailing =wXXX-hYYY-k-no with high-res =w1600
    return url.replace(/=w\d+-h\d+[^&]*$/, "=w1600");
  }
  return url;
}

async function fetchImage(url, fallbackUrl, destPath) {
  const headers = {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    Referer: "https://www.google.com/",
  };

  for (const candidate of [url, fallbackUrl].filter(Boolean)) {
    try {
      const res = await fetch(candidate, { headers, redirect: "follow" });
      if (res.ok) {
        const ct = res.headers.get("content-type") || "";
        if (ct.startsWith("image/") || ct.includes("octet-stream")) {
          const buf = Buffer.from(await res.arrayBuffer());
          if (buf.length > 500) {
            fs.writeFileSync(destPath, buf);
            return { ok: true, bytes: buf.length, usedFallback: candidate !== url };
          }
        }
      }
    } catch {
      // try next candidate
    }
  }
  return { ok: false };
}

async function runPool(items, concurrency, worker) {
  const results = [];
  let idx = 0;
  async function next() {
    while (idx < items.length) {
      const current = idx++;
      results[current] = await worker(items[current], current);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, next));
  return results;
}

async function main() {
  const allItems = [];
  for (const file of BATCH_FILES) {
    const full = path.join(RAW_DIR, file);
    if (!fs.existsSync(full)) {
      console.warn("Missing batch file:", full);
      continue;
    }
    const raw = JSON.parse(fs.readFileSync(full, "utf8"));
    const items = raw?.value?.items || [];
    for (const item of items) allItems.push(item);
  }

  console.log(`Loaded ${allItems.length} raw items from batch JSONs.`);

  // Separate street view item 165
  const byMonth = {};
  for (const item of allItems) {
    if (item.i === 165 || (item.capture || "").includes("Feb 2023") || !item.thumb) {
      continue;
    }
    const { uploadMonth, uploader, isVideo } = parseNav(item.nav);
    if (!uploadMonth || !PROJECTS_META[uploadMonth]) {
      console.warn(`Unknown uploadMonth for item #${item.i}: ${item.nav}`);
      continue;
    }
    if (!byMonth[uploadMonth]) byMonth[uploadMonth] = [];
    byMonth[uploadMonth].push({
      i: item.i,
      type: isVideo || (item.aria || "").toLowerCase().includes("video") ? "video" : "photo",
      duration: item.dur && item.dur !== "" ? item.dur : "",
      uploader,
      captureDate: (item.capture || "")
        .replace(/^Image capture:\s*/i, "")
        .replace(/Images may be subject to.*$/i, "")
        .replace(/©.*$/i, "")
        .trim(),
      dims: item.dims || "",
      thumb: (item.thumb || "").replace(/(&quot;|["'])+$/g, "").trim(),
      highRes: upgradeGoogleUrl((item.thumb || "").replace(/(&quot;|["'])+$/g, "").trim()),
      caption: KNOWN_CAPTIONS[item.i] || "",
    });
  }

  const downloadJobs = [];
  const projectJsonPlans = {};

  for (const [month, items] of Object.entries(byMonth)) {
    const meta = PROJECTS_META[month];
    const folder = path.join(ROOT, "public", "projects", meta.slug);
    fs.mkdirSync(folder, { recursive: true });

    // Sort by original index
    items.sort((a, b) => a.i - b.i);

    const mediaMeta = {};
    const coverCandidate =
      month === "Oct 2022"
        ? items.findIndex((x) => x.i === 10)
        : month === "Nov 2026"
          ? items.findIndex((x) => x.i === 1)
          : 0;

    items.forEach((item, idx) => {
      const filename = `${String(idx + 1).padStart(2, "0")}.jpg`;
      const destPath = path.join(folder, filename);
      mediaMeta[filename] = {
        type: item.type,
        ...(item.duration ? { duration: item.duration } : {}),
        ...(item.captureDate ? { captureDate: item.captureDate } : {}),
        ...(item.uploader ? { uploader: item.uploader } : {}),
        ...(item.dims ? { dims: item.dims } : {}),
        ...(item.caption ? { caption: item.caption } : {}),
      };
      downloadJobs.push({
        label: `${meta.slug}/${filename} (#${item.i})`,
        highRes: item.highRes,
        thumb: item.thumb,
        destPath,
      });
    });

    const coverFile = `${String((coverCandidate >= 0 ? coverCandidate : 0) + 1).padStart(2, "0")}.jpg`;
    projectJsonPlans[meta.slug] = {
      path: path.join(folder, "project.json"),
      data: {
        title: meta.title,
        titleTa: meta.titleTa,
        date: meta.date,
        sortDate: meta.sortDate,
        year: meta.year,
        location: meta.location,
        locationTa: meta.locationTa,
        category: meta.category,
        categoryTa: meta.categoryTa,
        status: meta.status,
        statusTa: meta.statusTa,
        summary: meta.summary,
        summaryTa: meta.summaryTa,
        featured: meta.featured,
        cover: coverFile,
        mediaMeta,
      },
    };
  }

  // Street View panorama thumbnail
  const locDir = path.join(ROOT, "public", "location");
  fs.mkdirSync(locDir, { recursive: true });
  downloadJobs.push({
    label: "location/street-view.jpg (panoid 5DQd-GEcGfhmJzsk0Bb67Q)",
    highRes:
      "https://streetviewpixels-pa.clients6.google.com/v1/thumbnail?cb_client=maps_sv.tactile&w=1600&h=900&pitch=0&panoid=5DQd-GEcGfhmJzsk0Bb67Q&yaw=96.75577",
    thumb:
      "https://streetviewpixels-pa.clients6.google.com/v1/thumbnail?cb_client=maps_sv.tactile&w=900&h=600&pitch=0&panoid=5DQd-GEcGfhmJzsk0Bb67Q&yaw=96.75577",
    destPath: path.join(locDir, "street-view.jpg"),
  });

  console.log(`Downloading ${downloadJobs.length} images with concurrency=8...`);
  let okCount = 0;
  let fallbackCount = 0;
  const failures = [];

  await runPool(downloadJobs, 8, async (job) => {
    if (fs.existsSync(job.destPath) && fs.statSync(job.destPath).size > 500) {
      okCount++;
      return;
    }
    const res = await fetchImage(job.highRes, job.thumb, job.destPath);
    if (res.ok) {
      okCount++;
      if (res.usedFallback) fallbackCount++;
    } else {
      failures.push(job.label);
    }
  });

  for (const plan of Object.values(projectJsonPlans)) {
    fs.writeFileSync(plan.path, JSON.stringify(plan.data, null, 2), "utf8");
  }

  console.log(
    `Done! Downloaded: ${okCount}/${downloadJobs.length} (fallback used: ${fallbackCount}, failed: ${failures.length})`
  );
  if (failures.length > 0) {
    console.log("Failures:", failures.slice(0, 20));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
