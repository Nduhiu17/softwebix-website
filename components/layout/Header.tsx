'use client';

import { useState } from "react";
import { Menu } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navigationItems = [
  "ABOUT US",
  "WEB DESIGN",
  "SOCIAL MEDIA",
  "MOBILE APPS",
  "PROGRAMMING",
  "CUSTOM BUSINESS TOOLS",
  "SUPPORT",
  "CONTACT US",
] as const;

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white py-3 px-6 relative z-[1000]">
      <nav className="flex flex-col lg:flex-row items-start justify-end w-full">
        {/* Logo */}
        <div className="flex items-center lg:absolute lg:top-full lg:left-6 -mt-4">
          <img src="/logo.svg" alt="Softwebix Logo" className="h-16 w-auto" />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex justify-end">
          <NavigationMenu>
            <NavigationMenuList className="flex items-center space-x-6">
              {navigationItems.map((item) => (
                <NavigationMenuItem key={item}>
                  <NavigationMenuLink className="text-xs font-bold text-gray-700 hover:text-purple-600 transition-colors cursor-pointer px-1 py-1">
                    {item}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-8 p-4">
                {navigationItems.map((item) => (
                  <button
                    key={item}
                    className="text-left text-lg font-medium text-gray-700 hover:text-purple-600 transition-colors py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
