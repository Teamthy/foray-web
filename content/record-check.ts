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
