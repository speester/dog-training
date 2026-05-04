const PLACEHOLDER = /\{\{([a-zA-Z0-9_]+)\}\}/g;

export function resolvePromptTemplate(
  template: string,
  values: Record<string, string>,
): string {
  return template.replace(PLACEHOLDER, (_match, key: string) => {
    if (key in values) {
      return values[key as keyof typeof values] ?? "";
    }
    return `{{${key}}}`;
  });
}
