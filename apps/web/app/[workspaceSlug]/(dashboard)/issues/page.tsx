"use client";

import { IssuesPage } from "@polaris/views/issues/components";
import { ErrorBoundary } from "@polaris/ui/components/common/error-boundary";

export default function Page() {
  return (
    <ErrorBoundary>
      <IssuesPage />
    </ErrorBoundary>
  );
}
