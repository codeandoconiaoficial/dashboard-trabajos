import React, { useState, useCallback } from "react";

interface ErrorState {
  hasError: boolean;
  error?: Error;
  errorInfo?: React.ErrorInfo;
}

export const useErrorBoundary = () => {
  const [errorState, setErrorState] = useState<ErrorState>({ hasError: false });

  const handleError = useCallback(
    (error: Error, errorInfo: React.ErrorInfo) => {
      console.error("ErrorBoundary caught an error:", error, errorInfo);
      setErrorState({
        hasError: true,
        error,
        errorInfo,
      });
    },
    [],
  );

  const handleReload = useCallback(() => {
    window.location.reload();
  }, []);

  const handleGoToDashboard = useCallback(() => {
    window.location.href = "/dashboard";
  }, []);

  return {
    errorState,
    handleError,
    handleReload,
    handleGoToDashboard,
  };
};
