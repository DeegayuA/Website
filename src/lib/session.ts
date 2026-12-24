/** Session storage that cannot break the page. Browsers that block all site
    data throw on the first touch of window.sessionStorage. */
export function readSession(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeSession(key: string, value: string) {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // Nothing to do: the value only saves work on the next page
  }
}
