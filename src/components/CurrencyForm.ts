export function CurrencyForm() {
  return `<section class="converter">
    <h1>Currency Converter</h1>

    <form id="converter-form">
      <div class="field">
        <label for="amount">Amount</label>
        <input
          id="amount"
          type="number"
          min="0"
          step="0.01"
          placeholder="Enter amount"
          required
        />
      </div>

      <div class="field">
        <label for="from-currency">From</label>
        <select id="from-currency" required>
          <!-- Options -->
        </select>
      </div>

      <button
        type="button"
        id="swap-btn"
        aria-label="Swap currencies"
      >
        ⇄
      </button>

      <div class="field">
        <label for="to-currency">To</label>
        <select id="to-currency" required>
          <!-- Options -->
        </select>
      </div>

      <button type="submit">
        Convert
      </button>
    </form>

    <section
      id="result"
      aria-live="polite">
    </section>
  </section>`;
}
