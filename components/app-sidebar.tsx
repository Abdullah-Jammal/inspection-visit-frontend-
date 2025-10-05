"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { items } from "@/routes/routes";

export function AppSidebar() {
  return (
    <Sidebar
      className="border-l border-border"
      side="right"
    >
      <SidebarContent dir="rtl" className="text-right">
        <SidebarGroup>
          <SidebarGroupLabel className="text-right">التطبيق</SidebarGroupLabel>
          <SidebarGroupContent dir="ltr" className="mt-6">
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className="flex flex-row-reverse justify-start gap-2"
                  >
                    <a href={item.url}>
                      <item.icon className="ml-2" /> 
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
