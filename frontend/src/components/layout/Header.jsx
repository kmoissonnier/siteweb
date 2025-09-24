import React, { useState } from "react";
import { Search, Phone, Mail, User, ShoppingCart } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";

const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const navigationItems = [
    {
      title: "Toutes nos formations",
      items: [
        "Chiffre",
        "Droit", 
        "Technologies numériques",
        "Gestion RH",
        "Soft Skills",
        "QSE",
        "Secteurs et métiers"
      ]
    },
    { title: "Intra/Sur-mesure", href: "#" },
    { title: "Conférences d'actualité", href: "#" },
    { title: "Événements", href: "#" },
    { title: "Formations digitales", href: "#" },
    { title: "Financement - CPF", href: "#" },
    { title: "Ressources", href: "#" }
  ];

  return (
    <header className="bg-white shadow-sm border-b">
      {/* Top section with logo and contact */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold text-blue-900">
              Lefebvre Dalloz
              <div className="text-sm font-normal text-gray-600">Compétences</div>
            </div>
            <div className="text-sm text-gray-600 hidden lg:block">
              <div>Organisme de formation</div>
              <div>professionnelle et continue</div>
            </div>
          </div>

          {/* Search bar */}
          <div className="flex-1 max-w-md mx-8 relative">
            <Input
              type="text"
              placeholder="Tapez votre recherche ici ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>

          {/* Contact and user info */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-orange-500">
              <Phone className="w-4 h-4" />
              <span className="text-sm hidden lg:block">01 84 16 05 05</span>
            </div>
            <div className="flex items-center space-x-2 text-orange-500">
              <Mail className="w-4 h-4" />
            </div>
            <div className="flex items-center space-x-2 text-orange-500">
              <User className="w-4 h-4" />
            </div>
            <div className="relative">
              <ShoppingCart className="w-4 h-4 text-orange-500" />
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation menu */}
      <nav className="bg-gray-50 border-t">
        <div className="container mx-auto px-4">
          <NavigationMenu>
            <NavigationMenuList className="flex space-x-6 py-2">
              {navigationItems.map((item, index) => (
                <NavigationMenuItem key={index}>
                  {item.items ? (
                    <>
                      <NavigationMenuTrigger className="text-blue-900 hover:text-orange-500 transition-colors">
                        {item.title}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div className="grid gap-2 p-4 w-64">
                          {item.items.map((subItem, subIndex) => (
                            <a
                              key={subIndex}
                              href="#"
                              className="block px-3 py-2 text-sm hover:bg-gray-100 rounded-md transition-colors"
                            >
                              {subItem}
                            </a>
                          ))}
                        </div>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <a
                      href={item.href}
                      className="text-blue-900 hover:text-orange-500 transition-colors font-medium px-3 py-2 rounded-md hover:bg-white"
                    >
                      {item.title}
                    </a>
                  )}
                </NavigationMenuItem>
              ))}
              <NavigationMenuItem>
                <Button className="bg-blue-900 hover:bg-blue-800 text-white ml-4">
                  Espace pédagogique
                </Button>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </nav>
    </header>
  );
};

export default Header;