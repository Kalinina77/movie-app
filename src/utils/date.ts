import { format, isValid, parseISO } from "date-fns";

export const getYear = (date?: string): string => {
  if (!date) return "";
  const parsed = parseISO(date);
  return isValid(parsed) ? format(parsed, "yyyy") : "";
};
