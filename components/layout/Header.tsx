"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

const navigationItems = [
  "ABOUT US",
  "WEB DESIGN",
  "SOCIAL MEDIA",
  "MOBILE APPS",
  "PROGRAMMING",
  "CUSTOM BUSINESS TOOLS",
  "SUPPORT",
  "CONTACT US",
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-white py-3 px-6">
      <nav className="  flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 bg-gradient-to-br from-purple-600 to-purple-800 rounded transform rotate-45"></div>
          <span className="text-lg font-bold text-gray-900">SOFTWEBIX</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex">
          <NavigationMenu>
            <NavigationMenuList className="flex items-center space-x-6">
              {navigationItems.map((item) => (
                <NavigationMenuItem key={item}>
                  <NavigationMenuLink
                    className="text-xs font-bold text-gray-700 hover:text-purple-600 transition-colors cursor-pointer px-1 py-1"
                  >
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
  )
}
