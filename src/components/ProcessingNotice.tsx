import { useElapsed } from '../hooks/useElapsed';

export function ProcessingNotice() {
  const slow = useElapsed(3000);
  return (
    <p role="status">
      {slow
        ? "This is taking longer than usual. Please don't close or refresh the page. We'll stop waiting after 6 seconds."
        : "We're contacting your bank. This usually takes about 2 seconds."}
    </p>
  );
}
