export type HashFunction = (text: string) => Promise<string>;
export function createRecordChecker(original: string, hash: HashFunction) {
  let storedPromise: Promise<string> | undefined;
  return {
    async check(text: string) {
      storedPromise ??= hash(original);
      const stored = await storedPromise;
      const recomputed = text === original ? stored : await hash(text);
      return { stored, recomputed, matches: stored === recomputed };
    },
  };
}

export async function sha256Text(text: string, digest: (bytes: Uint8Array) => Promise<ArrayBuffer>): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const result = await digest(bytes);
  return Array.from(new Uint8Array(result), (value) => value.toString(16).padStart(2, "0")).join("");
}
