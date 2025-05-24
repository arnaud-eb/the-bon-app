type RetryableOperation<T> = () => Promise<T>;

interface RetryOptions {
  maxRetries?: number;
  retryDelayMs?: number;
  onRetry?: (retryCount: number, maxRetries: number) => void;
}

export async function withRetry<T>(
  operation: RetryableOperation<T>,
  options: RetryOptions = {}
): Promise<T> {
  const {
    maxRetries = 3,
    retryDelayMs = 1000,
    onRetry = (retryCount, maxRetries) => {
      console.warn(
        `Operation failed, attempt ${retryCount} of ${maxRetries}. Retrying...`
      );
    },
  } = options;

  let lastError: unknown;

  for (let retryCount = 0; retryCount <= maxRetries; retryCount++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      if (retryCount < maxRetries) {
        onRetry(retryCount + 1, maxRetries);
        await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
      }
    }
  }

  throw lastError;
}
