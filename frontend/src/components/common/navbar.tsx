"use client";

import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Home, Film, MessageCircle, Compass, User, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export function Navbar() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const handleLogout = async () => {
    await session.logout();
    navigate("/login");
  };

  return (
    <div className="w-full p-4">
      <NavigationMenu className="mx-auto w-full">
        <NavigationMenuList className="flex gap-5">
          <NavigationMenuItem>
            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
              <Link to="/home" className="inline-flex items-center gap-2 hover:text-black">
                <Home className="h-4 w-4" />
                Home
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
              <Link to="/reels" className="inline-flex items-center gap-2 hover:text-black">
                <Film className="h-4 w-4" />
                Reels
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
              <Link to="/messages" className="inline-flex items-center gap-2 hover:text-black">
                <MessageCircle className="h-4 w-4" />
                Messages
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
              <Link to="/explore" className="inline-flex items-center gap-2 hover:text-black">
                <Compass className="h-4 w-4" />
                Explore
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
              <Link to="/profile" className="inline-flex items-center gap-2 hover:text-black">
                <User className="h-4 w-4" />
                Profile
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
              <Button onClick={handleLogout} className="inline-flex items-center gap-2 hover:text-black">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </NavigationMenuLink>
          </NavigationMenuItem>
          
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
