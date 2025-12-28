import '@testing-library/jest-dom'

// Extend Vi.Assertion to include jest-dom matchers for TypeScript
declare global {
  namespace Vi {
    interface Assertion<T = any> {
      toBeInTheDocument(): void
      toHaveTextContent(
        text: string | RegExp,
        options?: { normalizeWhitespace?: boolean }
      ): void
      toHaveClass(...classNames: (string | RegExp)[]): void
      toBeVisible(): void
      toBeDisabled(): void
      toBeEnabled(): void
      toHaveValue(value: string | string[] | number): void
    }
  }
}

export {}
