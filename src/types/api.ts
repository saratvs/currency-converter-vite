export type Code = [string, string];

export interface SupportedCodesResponse {
  supported_codes: Code[];
}
export interface CurrencyResponse {
  base_code: string;
  conversion_rates: Record<string, number>;
  result: string;
  time_last_update_unix: bigint;
  time_last_update_utc: string;
  time_next_update_unix: bigint;
  time_next_update_utc: string;
}
type errorType =
  | "no-data-available"
  | "unsupported-code"
  | "malformed-request"
  | "invalid-key"
  | "inactive-account"
  | "quota-reached"
  | "plan-upgrade-required";

export interface errorResponse {
  result: string;
  error_type: errorType;
}
