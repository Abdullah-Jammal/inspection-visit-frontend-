import { AppSidebar } from "@/components/shared/sidebar/app-sidebar"
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        {/* <SidebarTrigger /> */}
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
