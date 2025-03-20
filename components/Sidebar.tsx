"use client";

import Link from "next/link";
import type React from "react";
import { Calendar, Home, LogOut, User } from "lucide-react";
import { signOut } from "next-auth/react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import PrinteazeWidget from "./PrinteazeWidget";
import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";

// Reusable navigation item component
const NavItem = ({
  href,
  icon: Icon,
  children,
  onClick,
  isActive,
}: {
  href: string | null;
  icon: any;
  children: React.ReactNode;
  onClick?: () => void;
  isActive?: boolean;
}) => {
  // Base and active styles
  const baseStyles =
    "flex items-center space-x-2 transition-colors duration-200 w-full";
  const textStyles = isActive
    ? "text-white font-semibold"
    : "text-gray-300 hover:text-white";

  const content = (
    <div className={`${baseStyles} ${textStyles}`}>
      <Icon size={25} />
      <span className="text-lg font-medium hover:text-white">{children}</span>
    </div>
  );

  if (onClick) {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton
          onClick={onClick}
          isActive={isActive}
          className="bg-transparent hover:bg-gray-700/50 hover:text-white"
        >
          <Icon size={25} />
          <span>{children}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  }

  return (
    <SidebarMenuItem>
      {href !== null ? (
        <SidebarMenuButton
          asChild
          isActive={isActive}
          className="bg-transparent hover:bg-gray-700/50 group"
        >
          <Link
            href={href}
            className={isActive ? "" : "group-hover:text-gray-300"}
          >
            <Icon size={25} />
            <span>{children}</span>
          </Link>
        </SidebarMenuButton>
      ) : (
        <span>{content}</span>
      )}
    </SidebarMenuItem>
  );
};

// Logo component
const Logo = () => (
  <div className="p-6">
    <Link href="/" className="flex items-center space-x-2">
      <Image src={"/logo.png"} width={50} height={50} alt="logo" />
      <span className="text-xl font-bold text-white/80">WorkStudy</span>
    </Link>
  </div>
);

// Navigation section component
const NavSection = ({
  items,
  className = "",
  currentPath,
}: {
  items: {
    href: string | null;
    icon: any;
    label: string;
    onClick?: () => void;
  }[];
  className?: string;
  currentPath: string;
}) => (
  <SidebarMenu className={className}>
    {items.map((item, index) => (
      <NavItem
        key={index}
        href={item.href}
        icon={item.icon}
        onClick={item.onClick}
        isActive={item.href === currentPath}
      >
        {item.label}
      </NavItem>
    ))}
  </SidebarMenu>
);

const ResponsiveSidebar = () => {
  const pathname = usePathname();
  const { toggleSidebar } = useSidebar();

  const handleLogout = async () => {
    await signOut();
    toggleSidebar(); // Close sidebar on logout (mobile)
  };

  const mainNavItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/attendance", icon: Calendar, label: "Attendance" },
  ];

  const profileNavItems = [
    { href: "/profile", icon: User, label: "Profile" },
    { href: null, icon: LogOut, label: "Logout", onClick: handleLogout },
  ];

  return (
    <ShadcnSidebar
      className="!bg-gray-blue rounded-r-2xl text-white border-none"
      collapsible="offcanvas"
    >
      <SidebarHeader className="border-none">
        <Logo />
      </SidebarHeader>

      <SidebarContent className="p-6">
        <NavSection items={mainNavItems} currentPath={pathname} />
      </SidebarContent>

      {/* Printeaze Promotional Widget */}
      <div className="mt-auto">
        <PrinteazeWidget />
      </div>

      <SidebarFooter className="p-6 border-t border-gray-700">
        <NavSection items={profileNavItems} currentPath={pathname} />
      </SidebarFooter>
    </ShadcnSidebar>
  );
};

export default ResponsiveSidebar;
