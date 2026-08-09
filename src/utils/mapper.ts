import type { Code } from "../types/api";

export function mapCurrency(data: Code) {
  return {
    code: data[0],
    name: data[1],
  };
}
