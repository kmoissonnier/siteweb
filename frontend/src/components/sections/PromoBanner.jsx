import React, { useState } from "react";
import { X } from "lucide-react";
import { Button } from "../ui/button";

const PromoBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-orange-400 text-white py-3 relative">
      <div className="container mx-auto px-4 flex items-center justify-center text-sm">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
          <span className="font-medium">Bénéficiez de -25% sur votre 1ère formation</span>
          <span className="hidden md:inline">jusqu'au 30 septembre !</span>
        </div>
        <div className="ml-4">
          <span className="text-xs">Profitez de l'offre</span>
          <span className="font-medium mx-2">Mon projet</span>
          <span className="text-xs">! Vivez l'expérience Lefebvre Dalloz Compétences avec le code</span>
          <span className="font-bold mx-1">DECOUVERTELD</span>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          className="ml-4 border-white text-white hover:bg-white hover:text-orange-400 text-xs"
        >
          J'en profite !
        </Button>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 hover:bg-orange-500 rounded-full p-1 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default PromoBanner;