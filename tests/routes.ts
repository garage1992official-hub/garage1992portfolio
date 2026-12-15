export const buildSlugs = [
  "fa001",
  "fa002",
  "fa005",
  "fa006",
  "fa007",
  "fa008",
  "fa009",
  "fa010",
];

export const routes = [
  "/",
  "/builds/",
  "/contact/",
  ...buildSlugs.map((slug) => `/builds/${slug}/`),
];

export const viewports = [
  { name: "320x640", width: 320, height: 640 },
  { name: "375x812", width: 375, height: 812 },
  { name: "430x932", width: 430, height: 932 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "1024x768", width: 1024, height: 768 },
  { name: "1366x768", width: 1366, height: 768 },
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1920x1080", width: 1920, height: 1080 },
];
