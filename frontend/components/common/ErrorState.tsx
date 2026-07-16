import { JSX } from "react/jsx-runtime";

interface ErrorStateProps {
  message: string;
  actionLabel?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message,
  actionLabel = "Retry",
  onRetry,
}: ErrorStateProps): JSX.Element {
  return (
    <div className="app-error-state" role="alert">
      <p>{message}</p>
      {onRetry ? (
        <button className="button button--primary" type="button" onClick={onRetry}>
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
