import React from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Download } from "lucide-react";
import { mockCatalogs } from "../../data/mockData";

const Catalogs = () => {
  return (
    <section className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Tous nos catalogues de formations
        </h2>
        <p className="text-gray-600 text-lg">
          Visionnez nos books de formations Lefebvre Dalloz Compétences par métier
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {mockCatalogs.map((catalog) => (
          <Card 
            key={catalog.id} 
            className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-0 shadow-md bg-white"
          >
            <div className="relative overflow-hidden rounded-t-lg">
              <img 
                src={catalog.image} 
                alt={catalog.title}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              <div className="absolute top-4 right-4">
                <div className="bg-white/90 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Download className="w-4 h-4 text-orange-500" />
                </div>
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="text-sm font-semibold text-gray-900 text-center group-hover:text-orange-600 transition-colors">
                {catalog.title}
              </h3>
              <div className="mt-3">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-full border-orange-500 text-orange-600 hover:bg-orange-50 text-xs"
                >
                  Télécharger
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Catalogs;