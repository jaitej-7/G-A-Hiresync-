const STORAGE_KEY = "hiresync_careers_applications";
export function getPublicApplications() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error("Failed to parse public careers applications from localStorage", e);
    return [];
  }
}
export function savePublicApplication(app) {
  const newRecord = {
    ...app,
    id: `APP-${Date.now()}`,
    appliedAt: (/* @__PURE__ */ new Date()).toISOString(),
    source: "Careers Board",
    status: "New Applicant"
  };
  if (typeof window !== "undefined") {
    try {
      const existing = getPublicApplications();
      const updated = [newRecord, ...existing];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent("hiresync:new-application", { detail: newRecord }));
    } catch (e) {
      console.error("Failed to save careers application", e);
    }
  }
  return newRecord;
}
