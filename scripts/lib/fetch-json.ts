const MAX_ATTEMPTS = 4;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * GETs a JSON file, retrying network errors, rate limits and server errors with backoff, so one blip from a CDN doesn't
 * fail a whole build. A client error (404 and the like) is an answer, and fails at once.
 */
export async function fetchJson<T>(url: string, fetchImpl: typeof fetch = fetch, wait = sleep): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    let failure: Error;
    try {
      const response = await fetchImpl(url);
      if (response.ok) return (await response.json()) as T;
      failure = new Error(`GET ${url} failed: ${response.status} ${response.statusText}`);
      if (response.status < 500 && response.status !== 429) throw failure;
    } catch (error) {
      if (error === failure!) throw error;
      failure = error instanceof Error ? error : new Error(String(error));
    }
    if (attempt === MAX_ATTEMPTS) throw failure;
    await wait(500 * 2 ** attempt);
  }
}
