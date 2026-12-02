import { beforeEach, expect, it, vi } from "vitest";

import { getToken } from "../../client/src/api/client.js";

beforeEach(() => {
    const store = new Map();
    vi.stubGlobal("localStorage", {
        getItem: (k) => (store.has(k) ? store.get(k) : null),
        setItem: (k, v) => store.set(k, String(v)),
        removeItem: (k) => store.delete(k),
        clear: () => store.clear(),
    });
});

it("getToken returns null when no token is stored", () => {
    expect(getToken()).toBeNull();
});

it("getToken returns the stored token", () => {
    localStorage.setItem("token", "abc123");
    expect(getToken()).toBe("abc123");
});
