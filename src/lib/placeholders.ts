const PLACEHOLDER_TOKEN_RE = /\[TBD:[^\]]*\]/i;

export function isPlaceholder(value: string | null | undefined): boolean {
  if (!value) return false;
  return PLACEHOLDER_TOKEN_RE.test(value);
}

export function extractPlaceholderLabel(value: string): string {
  const match = value.match(/\[TBD:\s*([^\]]*)\]/i);
  return match?.[1]?.trim() ?? value;
}

export function findPlaceholderPaths(
  value: unknown,
  currentPath = ""
): { path: string; value: string }[] {
  const hits: { path: string; value: string }[] = [];

  if (typeof value === "string") {
    if (isPlaceholder(value)) {
      hits.push({ path: currentPath, value });
    }
    return hits;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      hits.push(...findPlaceholderPaths(item, `${currentPath}[${index}]`));
    });
    return hits;
  }

  if (value && typeof value === "object") {
    Object.entries(value as Record<string, unknown>).forEach(([key, entry]) => {
      const nextPath = currentPath ? `${currentPath}.${key}` : key;
      hits.push(...findPlaceholderPaths(entry, nextPath));
    });
  }

  return hits;
}
