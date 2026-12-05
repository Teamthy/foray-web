import { test } from "node:test";
import assert from "node:assert/strict";
import { groupFingerprint, breadcrumbItems, nextTabIndex, createCopyController } from "./component-logic.ts";

test("fingerprints are grouped in eights without changing their characters", () => {
  assert.equal(groupFingerprint("123456789abcdef"), "12345678\u20099abcdef");
  assert.equal(groupFingerprint("12345678"), "12345678");
  assert.equal(groupFingerprint(""), "");
  assert.ok(groupFingerprint("a".repeat(256)).split("\u2009").every((group) => group.length <= 8));
});

test("breadcrumbs follow the route hierarchy and known route labels", () => {
  assert.deepEqual(breadcrumbItems("/docs/client-credentials"), [
    { label: "Home", href: "/" }, { label: "Docs", href: "/docs" }, { label: "Client credentials", href: "/docs/client-credentials" },
  ]);
  assert.deepEqual(breadcrumbItems("/"), [{ label: "Home", href: "/" }]);
  assert.throws(() => breadcrumbItems("/does-not-exist"), /unknown route/i);
});

test("tabs navigate and skip disabled tabs with wrapping", () => {
  const disabled = [false, true, false];
  assert.equal(nextTabIndex(0, "ArrowRight", disabled), 2);
  assert.equal(nextTabIndex(0, "ArrowLeft", disabled), 2);
  assert.equal(nextTabIndex(2, "Home", disabled), 0);
  assert.equal(nextTabIndex(0, "End", disabled), 2);
  assert.equal(nextTabIndex(0, "Escape", disabled), 0);
  assert.equal(nextTabIndex(0, "ArrowRight", [true, true]), 0);
});

test("copy reports success, failure, reset and cancels a stale reset", async () => {
  const callbacks: (() => void)[] = [];
  const states: string[] = [];
  const schedule = (callback: () => void, delay: number) => { assert.equal(delay, 2000); callbacks.push(callback); return callbacks.length; };
  const cancel = (id: number) => { callbacks[id - 1] = () => {}; };
  const copy = createCopyController((state) => states.push(state), schedule, cancel);
  let copied = "";
  await copy.run("value", async (text) => { copied = text; });
  assert.equal(copied, "value"); assert.equal(states.at(-1), "copied");
  await copy.run("value", async () => { throw new Error("no access"); });
  assert.equal(states.at(-1), "failed");
  callbacks[0](); assert.equal(states.at(-1), "failed");
  callbacks[1](); assert.equal(states.at(-1), "idle");
  copy.dispose();
});
