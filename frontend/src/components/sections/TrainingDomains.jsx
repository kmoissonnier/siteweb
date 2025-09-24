import React from "react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { mockTrainingDomains } from "../../data/mockData";

const TrainingDomains = () => {
  return (
    <section className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Nos domaines de formation
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockTrainingDomains.map((domain) => (
          <Card 
            key={domain.id} 
            className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 border-0 shadow-md"
          >
            <div className="relative overflow-hidden rounded-t-lg">
              <img 
                src={domain.image} 
                alt={domain.title}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white text-xl font-bold mb-2">{domain.title}</h3>
                <Badge className="bg-orange-500 hover:bg-orange-600 text-white">
                  {domain.categories.length} spécialités
                </Badge>
              </div>
            </div>
            <CardContent className="p-4">
              <div className="space-y-2">
                {domain.categories.slice(0, 4).map((category, index) => (
                  <div key={index} className="text-sm text-gray-600 hover:text-orange-500 transition-colors cursor-pointer">
                    • {category}
                  </div>
                ))}
                {domain.categories.length > 4 && (
                  <div className="text-sm text-orange-500 font-medium cursor-pointer hover:underline">
                    + {domain.categories.length - 4} autres spécialités
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default TrainingDomains;