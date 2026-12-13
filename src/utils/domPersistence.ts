export const QUICK_TASK_DRAFT_KEY = "quickTaskDraft";

/**
 * Saves the quick-add task draft string to localStorage.
 */
export const saveQuickDraft = (draft: string): void => {
  try {
    if (draft) {
      window.localStorage.setItem(QUICK_TASK_DRAFT_KEY, draft);
    } else {
      window.localStorage.removeItem(QUICK_TASK_DRAFT_KEY);
    }
  } catch {
    // Ignore storage quota or private browsing errors
  }
};

/**
 * Loads the quick-add task draft string from localStorage.
 */
export const loadQuickDraft = (): string => {
  try {
    return window.localStorage.getItem(QUICK_TASK_DRAFT_KEY) ?? "";
  } catch {
    return "";
  }
};

/**
 * Clears the quick-add task draft from localStorage.
 */
export const clearQuickDraft = (): void => {
  try {
    window.localStorage.removeItem(QUICK_TASK_DRAFT_KEY);
  } catch {
    // Ignore storage errors
  }
};

/**
 * Updates the browser document title via direct DOM manipulation to reflect pending tasks.
 */
export const syncDocumentTitleWithTaskCount = (pendingCount: number, totalCount: number): void => {
  if (typeof document === "undefined") return;
  document.title =
    totalCount === 0
      ? "Todo App"
      : pendingCount > 0
        ? `Todo App (${pendingCount} pending)`
        : "Todo App (All done!)";
};

/**
 * Updates a DOM status indicator element's text and active state using DOM manipulation.
 */
export const updateDomStatusBanner = (elementId: string, message: string): void => {
  if (typeof document === "undefined") return;
  const el = document.getElementById(elementId);
  if (!el) return;

  el.textContent = message;
  el.classList.add("dom-status-updated");
  el.setAttribute("data-updated-at", new Date().toISOString());

  window.setTimeout(() => {
    el.classList.remove("dom-status-updated");
  }, 1500);
};

/**
 * Scrolls to a newly created task element in the DOM and briefly highlights it.
 */
export const highlightTaskElementInDom = (taskId: string): void => {
  if (typeof document === "undefined") return;
  const taskElement = document.getElementById(taskId);
  if (!taskElement) return;

  taskElement.scrollIntoView({ behavior: "smooth", block: "nearest" });
  const prevBoxShadow = taskElement.style.boxShadow;
  const prevTransition = taskElement.style.transition;

  taskElement.style.transition = "box-shadow 0.3s ease, transform 0.25s ease";
  taskElement.style.boxShadow = "0 0 0 3px rgba(255, 255, 255, 0.85)";
  taskElement.style.transform = "scale(1.01)";
  taskElement.setAttribute("data-newly-added", "true");

  window.setTimeout(() => {
    taskElement.style.boxShadow = prevBoxShadow;
    taskElement.style.transform = "";
    taskElement.style.transition = prevTransition;
    taskElement.removeAttribute("data-newly-added");
  }, 1200);
};

/**
 * Creates a temporary DOM badge element inside the target container and removes it after a delay.
 */
export const appendTemporaryDomBadge = (containerId: string, label: string): void => {
  if (typeof document === "undefined") return;
  const container = document.getElementById(containerId);
  if (!container) return;

  const existingBadge = container.querySelector("[data-dom-badge='true']");
  existingBadge?.remove();

  const badge = document.createElement("span");
  badge.setAttribute("data-dom-badge", "true");
  badge.textContent = label;
  badge.style.marginLeft = "8px";
  badge.style.padding = "2px 8px";
  badge.style.borderRadius = "999px";
  badge.style.fontSize = "11px";
  badge.style.fontWeight = "600";
  badge.style.backgroundColor = "rgba(128, 128, 128, 0.2)";

  container.appendChild(badge);
  window.setTimeout(() => {
    badge.remove();
  }, 2000);
};
