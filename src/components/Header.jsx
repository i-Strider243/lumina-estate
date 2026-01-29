import React, { useState } from 'react';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Button } from './ui/button';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from '@/favicon_io/android-chrome-512x512.png';


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  let location = useLocation().pathname;

  const isActive = (path) => {
    return location === path ? 'text-blue-600 bg-blue-200 font-semibold' : 'text-gray-600 hover:text-blue-600';
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="w-full mx-auto">
        <div className="flex justify-between w-full px-4 py-4 sm:py-0 bg-blue-100 sm:px-6 lg:px-8">
          <div className="flex">
            <Link
              to="/"
              className="shrink-0 flex items-center gap-2 cursor-pointer"
            >
              <div className="rounded-lg overflow-hidden">
                <img src={Logo} className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                Lumina Estates
              </h3>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
            <NavigationMenu className="ml-auto">
              <NavigationMenuList className="p-4">
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link to="/" className={`${isActive("/")}`}>
                      Home
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link to="/about" className={`${isActive("/about")}`}>
                      About
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link to="/listings" className={`${isActive("/listings")}`}>
                      Listings
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Mobile Nav Toggle */}
          <div className="flex items-center sm:hidden">
            <Button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-4 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
            >
              {isMenuOpen ? (
                <X className="block h-6 w-6" />
              ) : (
                <Menu className="block h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="sm:hidden">
          <div className="pt-2 pb-3 space-y-1">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
                isActive("/")
                  ? "bg-indigo-50 border-indigo-500 text-indigo-700"
                  : "border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700"
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
                isActive("/about")
                  ? "bg-indigo-50 border-indigo-500 text-indigo-700"
                  : "border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700"
              }`}
            >
              About
            </Link>
            <Link
              to="/listings"
              onClick={() => setIsMenuOpen(false)}
              className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
                isActive("/listings")
                  ? "bg-indigo-50 border-indigo-500 text-indigo-700"
                  : "border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700"
              }`}
            >
              Listings
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
