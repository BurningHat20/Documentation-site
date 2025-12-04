import { useLocation } from "react-router-dom";
import {
  ChevronDown,
  Book,
  FileText,
  Code,
  Layers,
  Terminal,
  Lightbulb,
} from "lucide-react";
import { navigation } from "@/lib/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

// Icons for each section
const sectionIcons = {
  "Getting Started": Book,
  "Core Concepts": Lightbulb,
  Components: Layers,
  "API Reference": Terminal,
  Examples: Code,
};

function NavSection({ section }) {
  const location = useLocation();
  const Icon = sectionIcons[section.title] || FileText;
  const hasActiveItem = section.items.some(
    (item) => item.href === location.pathname
  );

  return (
    <Collapsible
      defaultOpen={hasActiveItem || true}
      className="group/collapsible"
    >
      <SidebarGroup>
        <SidebarGroupLabel asChild>
          <CollapsibleTrigger className="flex w-full items-center justify-between">
            <span className="flex items-center gap-2">
              <Icon className="h-4 w-4" />
              {section.title}
            </span>
            <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
          </CollapsibleTrigger>
        </SidebarGroupLabel>
        <CollapsibleContent>
          <SidebarGroupContent>
            <SidebarMenu>
              {section.items.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild isActive={isActive}>
                      <a href={item.href}>
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </CollapsibleContent>
      </SidebarGroup>
    </Collapsible>
  );
}

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="border-b px-6 py-4">
        <a href="/" className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-md bg-primary" />
          <span className="font-bold">Documentation</span>
        </a>
      </SidebarHeader>
      <SidebarContent>
        {navigation.map((section) => (
          <NavSection key={section.title} section={section} />
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
