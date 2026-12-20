'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { JSX } from "react/jsx-runtime";

interface SiderbarMenuItemProps {
    path: string;
    icon: JSX.Element;
    title: string;
    subtitle: string;
}

export const SiderbarMenuItem = ({ path, icon, title, subtitle }: SiderbarMenuItemProps) => {
   const currentPath = usePathname();
    return (
       <Link
          href={path}
          className={`
            w-full px-2 inline-flex space-x-2 items-center py-3
            ${currentPath === path ? 'bg-blue-800' : ' '}
          `}
        >
          <div>
            {icon}
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold leading-5 text-white">
              {title}
            </span>
            <span className="text-sm text-white/50 hidden md:block">
              {subtitle}
            </span>
          </div>
        </Link>
  )
}

