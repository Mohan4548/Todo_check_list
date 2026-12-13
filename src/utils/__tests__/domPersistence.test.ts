import {
  QUICK_TASK_DRAFT_KEY,
  appendTemporaryDomBadge,
  clearQuickDraft,
  loadQuickDraft,
  saveQuickDraft,
  syncDocumentTitleWithTaskCount,
  updateDomStatusBanner,
} from "../domPersistence";

describe("domPersistence utilities", () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, val: string) => {
          store.set(key, val);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
      setTimeout: (fn: () => void) => {
        fn();
        return 0;
      },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("saves, loads, and clears quick task draft in localStorage", () => {
    expect(loadQuickDraft()).toBe("");
    saveQuickDraft("Buy milk");
    expect(window.localStorage.getItem(QUICK_TASK_DRAFT_KEY)).toBe("Buy milk");
    expect(loadQuickDraft()).toBe("Buy milk");

    clearQuickDraft();
    expect(loadQuickDraft()).toBe("");
  });

  it("removes key when saving empty draft", () => {
    saveQuickDraft("Draft");
    saveQuickDraft("");
    expect(window.localStorage.getItem(QUICK_TASK_DRAFT_KEY)).toBeNull();
  });

  it("updates document.title based on pending and total task counts", () => {
    const mockDoc = { title: "" };
    vi.stubGlobal("document", mockDoc);

    syncDocumentTitleWithTaskCount(0, 0);
    expect(mockDoc.title).toBe("Todo App");

    syncDocumentTitleWithTaskCount(3, 5);
    expect(mockDoc.title).toBe("Todo App (3 pending)");

    syncDocumentTitleWithTaskCount(0, 2);
    expect(mockDoc.title).toBe("Todo App (All done!)");
  });

  it("updates status element textContent and classList via DOM lookup", () => {
    const classes = new Set<string>();
    const attrs = new Map<string, string>();
    const mockEl = {
      textContent: "",
      classList: {
        add: (cls: string) => classes.add(cls),
        remove: (cls: string) => classes.delete(cls),
      },
      setAttribute: (k: string, v: string) => attrs.set(k, v),
    };
    vi.stubGlobal("document", {
      getElementById: (id: string) => (id === "quick-add-dom-status" ? mockEl : null),
    });

    updateDomStatusBanner("quick-add-dom-status", "Saved to localStorage");
    expect(mockEl.textContent).toBe("Saved to localStorage");
    expect(attrs.has("data-updated-at")).toBe(true);
    expect(classes.has("dom-status-updated")).toBe(false);
  });

  it("creates, appends, and cleans up a temporary DOM badge element", () => {
    const appended: Array<{ textContent: string; removed: boolean }> = [];
    const mockContainer = {
      querySelector: () => null,
      appendChild: (node: { textContent: string; removed: boolean }) => appended.push(node),
    };
    vi.stubGlobal("document", {
      getElementById: (id: string) => (id === "quick-add-dom-feedback" ? mockContainer : null),
      createElement: () => {
        const el = {
          textContent: "",
          style: {},
          removed: false,
          setAttribute: () => {},
          remove: () => {
            el.removed = true;
          },
        };
        return el;
      },
    });

    appendTemporaryDomBadge("quick-add-dom-feedback", "Saved ✓");
    expect(appended).toHaveLength(1);
    expect(appended[0].textContent).toBe("Saved ✓");
    expect(appended[0].removed).toBe(true);
  });
});
