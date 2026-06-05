"use client";

import { DashboardLayout } from "@polaris/views/layout";
import { PolarisIcon } from "@polaris/ui/components/common/polaris-icon";
import { SearchCommand, SearchTrigger } from "@polaris/views/search";
import { ChatFab, ChatWindow } from "@polaris/views/chat";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout
      loadingIndicator={<PolarisIcon className="size-6" />}
      searchSlot={<SearchTrigger />}
      extra={
        <>
          <SearchCommand />
          <ChatWindow />
          <ChatFab />
        </>
      }
    >
      {children}
    </DashboardLayout>
  );
}
