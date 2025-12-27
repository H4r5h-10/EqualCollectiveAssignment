import { Link, NavLink, useLocation } from "react-router-dom";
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

import { Home, User, Settings } from "lucide-react";

export default function AppSidebar() {
  const { pathname } = useLocation();

  return (
    <Sidebar variant="floating" className="py-6">
      <SidebarContent className="w-32 pt-8 bg-[#F6F7F9]">
        <SidebarGroup>
          <SidebarGroupLabel>General</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      `
        rounded-md transition-colors
        ${
          isActive
            ? "bg-white text-[#2E7D32] font-semibold shadow-sm"
            : "text-gray-600 hover:bg-white/70"
        }
        `
                    }
                  >
                    <Home className="h-4 w-4" />
                    <span>Runs</span>
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
