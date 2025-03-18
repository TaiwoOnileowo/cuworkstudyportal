"use client";
import Link from "next/link";
import type React from "react";
import { v4 as uuidv4 } from "uuid";

import {
  Home,
  Calendar,
  LogOut,
  User,
  Printer,
  ExternalLink,
} from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { PrintJobFile } from "@/types";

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
    "flex items-center space-x-2 transition-colors duration-200";
  const textStyles = isActive
    ? "text-white font-semibold"
    : "text-gray-300 hover:text-white";

  const content = (
    <div className={`${baseStyles} ${textStyles}`}>
      <Icon size={25} className={isActive ? "text-white" : ""} />
      <span className="text-lg font-medium">{children}</span>
    </div>
  );

  if (onClick) {
    return (
      <li>
        <button onClick={onClick} className="w-full">
          {content}
        </button>
      </li>
    );
  }

  return (
    <li>
      {href !== null ? (
        <Link href={href}>{content}</Link>
      ) : (
        <span>{content}</span>
      )}
    </li>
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

// Printeaze Promotional Widget
const PrinteazeWidget = () => {
  const handlePrintNow = () => {
    // Trigger file download
    const fileUrl = "/attendance-sheet.docx"; // Local file path
    const anchor = document.createElement("a");
    anchor.href = fileUrl;
    anchor.download = "Work_Study_Attendance_Sheet.docx"; // Set a default name
    anchor.click();

    // Redirect to Telegram bot after a short delay
    setTimeout(() => {
      window.location.href = "https://t.me/printeaze_bot?start=file-wsas";
    }, 1000);
  };
  return (
    <div className="mx-4 mb-6 overflow-hidden rounded-xl border border-pink/30 bg-gradient-to-br from-[#1a1d2c] to-[#2d2a3e] shadow-lg">
      <div className="p-4">
        <div className="flex items-center  mb-3">
          <div className="relative h-8 w-24">
            <Image
              src="/printeaze2.svg"
              alt="Printeaze Logo"
              fill
              className="object-contain"
            />
          </div>
        </div>

        <h3 className="text-white font-semibold mb-2">
          Print Attendance Sheet
        </h3>
        <p className="text-gray-300 text-sm mb-3">
          Get your attendance sheet printed with ease and convenience!
        </p>

        <div className="flex space-x-2">
          <Button
            className="w-full bg-pink hover:bg-pink/90 text-white flex items-center justify-center"
            size="sm"
            onClick={handlePrintNow}
          >
            <Printer className="mr-1 h-4 w-4" />
            Print Now
          </Button>

          <Button
            variant="outline"
            size="sm"
            asChild
            className="border-gray-600 text-gray-300 hover:text-white hover:bg-gray-700"
          >
            <Link href={"https://printeaze.com/"}>
              <ExternalLink className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* <div className="bg-[#232635] px-4 py-2 text-xs text-gray-400 flex items-center justify-between">
        <span>Campus delivery available</span>
        <span className="font-medium text-pink">20% OFF</span>
      </div> */}
    </div>
  );
};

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
  <ul className={`space-y-4 ${className}`}>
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
  </ul>
);

const Sidebar = () => {
  const pathname = usePathname();

  const handleLogout = async () => {
    await signOut();
    // onNavItemClick?.();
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
    <div className="w-64 h-full text-white flex flex-col bg-gray-blue rounded-r-2xl">
      <Logo />

      {/* Main Navigation */}
      <nav className="flex-1 p-6">
        <NavSection items={mainNavItems} currentPath={pathname} />
      </nav>

      {/* Printeaze Promotional Widget */}
      <PrinteazeWidget />

      {/* Profile and Logout */}
      <div className="p-6 border-t border-gray-700">
        <NavSection items={profileNavItems} currentPath={pathname} />
      </div>
    </div>
  );
};

export default Sidebar;
