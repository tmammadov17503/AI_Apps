const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const catalogSource = fs.readFileSync(
  path.join(__dirname, "..", "script.js"),
  "utf8",
);

function expectCatalogEntry({ name, url, category }) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const escapedUrl = url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const escapedCategory = category.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const entryPattern = new RegExp(
    `name:\\s*"${escapedName}"[\\s\\S]*?url:\\s*"${escapedUrl}"[\\s\\S]*?category:\\s*"${escapedCategory}"`,
  );

  assert.match(catalogSource, entryPattern);
}

test("DataRace is listed in AI & Agents", () => {
  expectCatalogEntry({
    name: "DataRace",
    url: "https://www.datarace.ai/en/races",
    category: "ai-agents",
  });
});

test("InvoApp is listed in Markets & Signals", () => {
  expectCatalogEntry({
    name: "InvoApp",
    url: "https://app.invoapp.com",
    category: "markets-signals",
  });
});

test("OpenGym is listed in Utility & Lifestyle", () => {
  expectCatalogEntry({
    name: "OpenGym",
    url: "https://opengym.ch",
    category: "utility-life",
  });
});

test("Baku Pulse is listed in My Apps", () => {
  expectCatalogEntry({
    name: "Baku Pulse",
    url: "https://vercel.com/tt08/baku-pulse",
    category: "my-apps",
  });
});

test("new personal projects are listed in My Apps", () => {
  expectCatalogEntry({
    name: "GEZ Walks",
    url: "https://tmammadov17503.github.io/gez_walks/",
    category: "my-apps",
  });
  expectCatalogEntry({
    name: "OTUR",
    url: "https://tmammadov17503.github.io/otur/",
    category: "my-apps",
  });
});

test("Genspark is listed in AI & Agents", () => {
  expectCatalogEntry({
    name: "Genspark Super Agent",
    url: "https://www.genspark.ai/agents?type=super_agent",
    category: "ai-agents",
  });
});

test("new repositories are listed in GitHub Repos", () => {
  expectCatalogEntry({
    name: "Kronos",
    url: "https://github.com/shiyu-coder/Kronos",
    category: "github-repos",
  });
  expectCatalogEntry({
    name: "Vibe-Trading",
    url: "https://github.com/HKUDS/Vibe-Trading",
    category: "github-repos",
  });
});

test("new study tools are listed in Learning & Courses", () => {
  expectCatalogEntry({
    name: "Notova",
    url: "https://notova.ai",
    category: "learning-courses",
  });
  expectCatalogEntry({
    name: "HigherEd by Whop",
    url: "https://edu.whop.com",
    category: "learning-courses",
  });
});

test("BYOjet is listed in Travel & Booking without tracking parameters", () => {
  expectCatalogEntry({
    name: "BYOjet",
    url: "https://home.byojet.com/?country=au",
    category: "travel-flights",
  });
  assert.doesNotMatch(catalogSource, /_gcl_|_ga=/);
});

test("new rail and hotel tools are listed in Travel & Booking", () => {
  expectCatalogEntry({
    name: "Eurostar",
    url: "https://www.eurostar.com/uk-en",
    category: "travel-flights",
  });
  expectCatalogEntry({
    name: "Avanti Superfare",
    url: "https://www.avantisuperfare.co.uk",
    category: "travel-flights",
  });
  expectCatalogEntry({
    name: "Priceline Hotels",
    url: "https://www.priceline.com/?tab=hotels",
    category: "travel-flights",
  });
  expectCatalogEntry({
    name: "TrainPal",
    url: "https://www.mytrainpal.com/",
    category: "travel-flights",
  });
});

test("myDigin is listed in Utility & Lifestyle", () => {
  expectCatalogEntry({
    name: "myDigin",
    url: "https://mydigin.com/dashboard/",
    category: "utility-life",
  });
});

test("catalog excludes supplied advertising parameters", () => {
  assert.doesNotMatch(catalogSource, /gad_source|gad_campaignid|gclid|refclickid|allianceId/);
});

test("targetjobs is listed in Job Searches", () => {
  expectCatalogEntry({
    name: "targetjobs",
    url: "https://targetjobs.co.uk/dashboard/",
    category: "job-searches",
  });
});

test("new UK graduate career sites are listed in Job Searches", () => {
  expectCatalogEntry({
    name: "Higherin",
    url: "https://higherin.com",
    category: "job-searches",
  });
  expectCatalogEntry({
    name: "GRB",
    url: "https://www.grb.uk.com",
    category: "job-searches",
  });
});

test("new viewing links are listed in Media & Streaming", () => {
  expectCatalogEntry({
    name: "Kinogo",
    url: "https://kinogo.online",
    category: "media-streaming",
  });
  expectCatalogEntry({
    name: "Love Island on ITVX",
    url: "https://www.itv.com/watch/love-island/2a3697/2a3697a0001",
    category: "media-streaming",
  });
});

test("DeepTutor is listed in GitHub Repos", () => {
  expectCatalogEntry({
    name: "DeepTutor",
    url: "https://github.com/HKUDS/DeepTutor",
    category: "github-repos",
  });
});

test("LinkedIn Agent Skill is listed in GitHub Repos", () => {
  expectCatalogEntry({
    name: "LinkedIn Agent Skill",
    url: "https://github.com/Jakeschincariol/linkedin-agent-skill",
    category: "github-repos",
  });
});

test("new AI workflow repositories are listed in GitHub Repos", () => {
  expectCatalogEntry({
    name: "Graphify",
    url: "https://github.com/Graphify-Labs/graphify",
    category: "github-repos",
  });
  expectCatalogEntry({
    name: "ComfyUI",
    url: "https://github.com/Comfy-Org/ComfyUI",
    category: "github-repos",
  });
});

test("Founder Skill and Humanizer are listed in GitHub Repos", () => {
  expectCatalogEntry({
    name: "Founder Skill",
    url: "https://github.com/Jakeschincariol/founder-skill",
    category: "github-repos",
  });
  expectCatalogEntry({
    name: "Humanizer",
    url: "https://github.com/blader/humanizer",
    category: "github-repos",
  });
});

test("new trading repositories are listed in GitHub Repos", () => {
  expectCatalogEntry({
    name: "AI Trading Agent V2",
    url: "https://github.com/Gajesh2007/ai-trading-agent-v2",
    category: "github-repos",
  });
  expectCatalogEntry({
    name: "TradingAgents",
    url: "https://github.com/tauricresearch/tradingagents",
    category: "github-repos",
  });
  expectCatalogEntry({
    name: "Day Trader Skill",
    url: "https://github.com/jakeschincariol/day-trader-skill",
    category: "github-repos",
  });
});
