import { routes } from "./nav.ts";

export function groupFingerprint(value: string): string {
  return value.match(/.{1,8}/gu)?.join("\u2009") ?? "";
}

export function breadcrumbItems(path: string): { label: string; href: string }[] {
  if (!Object.hasOwn(routes, path)) throw new Error(`Unknown route: ${path}`);
  const items = [{ label: routes["/"].label, href: "/" }];
  let current = "";
  for (const segment of path.split("/").filter(Boolean)) {
    current += `/${segment}`;
    if (Object.hasOwn(routes, current)) items.push({ label: routes[current].label, href: current });
  }
  return items;
}

export function nextTabIndex(index: number, key: string, disabled: readonly boolean[]): number {
  const enabled = disabled.flatMap((isDisabled, i) => isDisabled ? [] : [i]);
  if (!enabled.length) return index;
  if (key === "Home") return enabled[0];
  if (key === "End") return enabled[enabled.length - 1];
  if (key !== "ArrowLeft" && key !== "ArrowRight") return index;
  const step = key === "ArrowRight" ? 1 : -1;
  for (let n = 1; n <= disabled.length; n++) {
    const candidate = (index + step * n + disabled.length) % disabled.length;
    if (!disabled[candidate]) return candidate;
  }
  return index;
}

export type CopyState = "idle" | "copied" | "failed";
export function createCopyController<T>(
  setState: (state: CopyState) => void,
  schedule: (fn: () => void, delay: number) => T,
  cancel: (timer: T) => void,
) {
  let timer: T | undefined;
  let serial = 0;
  return {
    async run(text: string, write: (value: string) => Promise<void>) {
      const request = ++serial;
      if (timer !== undefined) { cancel(timer); timer = undefined; }
      try { await write(text); if (request === serial) setState("copied"); }
      catch { if (request === serial) setState("failed"); }
      if (request === serial) timer = schedule(() => { timer = undefined; setState("idle"); }, 2000);
    },
    dispose() { serial++; if (timer !== undefined) cancel(timer); },
  };
}
