"use client";
import Link from "next/link";
import { Home, Calendar, LogOut, User } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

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

      {/* Profile and Logout */}
      <div className="p-6 border-t border-gray-700">
        <NavSection items={profileNavItems} currentPath={pathname} />
      </div>
    </div>
  );
};

export default Sidebar;
