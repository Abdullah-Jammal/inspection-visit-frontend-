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
import { motion } from "framer-motion";

export function AppSidebar() {


  return (
    <Sidebar
      side="right"
      className="border-l border-border bg-gradient-to-b from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 shadow-sm"
    >
      <SidebarContent dir="rtl" className="text-right py-6 px-3">
        <SidebarGroup>
          <SidebarGroupLabel className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
            الزيارة التفتيشية
          </SidebarGroupLabel>

          <SidebarGroupContent dir="ltr" className="mt-3">
            <SidebarMenu className="space-y-1.5">
              {items.map((item, index) => (
                <SidebarMenuItem key={item.title}>
                  <motion.div
                    initial={{ x: 20 }}
                    animate={{ x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <SidebarMenuButton
                      asChild
                      className="flex flex-row-reverse items-center justify-start gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-all duration-200 group"
                    >
                      <a href={item.url}>
                        <item.icon className="ml-2 size-5 transition-transform" />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </motion.div>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
