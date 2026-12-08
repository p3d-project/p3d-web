type ClassValue = string | false | null | undefined;

/** Join class names, dropping empty values. */
export function cn(...inputs: ClassValue[]) {
  return inputs.filter(Boolean).join(" ");
}
