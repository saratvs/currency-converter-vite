export interface Currency {
  code: string;
  name: string;
}

export interface CurrencyListResponse {
  result: string;
  supported_codes: Currency[];
}

export interface ExchangeRateResponse {
  result: string;
  base_code: string;
  conversion_rates: Record<string, number>;
}
