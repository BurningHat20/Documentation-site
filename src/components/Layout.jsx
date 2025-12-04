import { useLocation } from "react-router-dom";
import { AppSidebar } from "./AppSidebar";
import { Header } from "./Header";
import { TableOfContents } from "./TableOfContents";
import { Breadcrumbs } from "./Breadcrumbs";
import { DocsPagination } from "./DocsPagination";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

export function Layout({ children }) {
  const location = useLocation();

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <div className="flex flex-1 flex-col">
          <div className="flex items-center gap-3 px-4 py-3 border-b">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-6" />
            <Breadcrumbs pathname={location.pathname} />
          </div>
          <div className="flex flex-1">
            {/* Main Content */}
            <main className="flex-1 px-4 py-6 md:px-6 lg:px-8">
              <div className="mx-auto max-w-3xl">
                <div className="mdx-content">{children}</div>
                <DocsPagination pathname={location.pathname} />
              </div>
            </main>

            {/* Table of Contents */}
            <aside className="hidden w-64 shrink-0 xl:block">
              <div className="sticky top-20 py-6 pr-4">
                <TableOfContents />
              </div>
            </aside>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
