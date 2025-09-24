import React from "react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Star, Clock, Users } from "lucide-react";
import { mockFeaturedTrainings } from "../../data/mockData";

const FeaturedTrainings = () => {
  return (
    <section className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Découvrez nos formations du moment
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockFeaturedTrainings.map((training) => (
          <Card 
            key={training.id} 
            className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-0 shadow-md bg-white"
          >
            <CardContent className="p-6">
              {training.badge && (
                <div className="mb-3">
                  <Badge 
                    className={
                      training.badge === "Incontournables" 
                        ? "bg-blue-100 text-blue-800 hover:bg-blue-200" 
                        : "bg-green-100 text-green-800 hover:bg-green-200"
                    }
                  >
                    {training.badge}
                  </Badge>
                </div>
              )}
              
              <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-3 group-hover:text-orange-600 transition-colors">
                {training.title}
              </h3>
              
              <div className="mb-4">
                <Badge variant="outline" className="text-orange-600 border-orange-300">
                  {training.category}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <div className="text-2xl font-bold text-orange-600">
                  {training.price}
                </div>
                {training.rating && (
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{training.rating}/5</span>
                    </div>
                    <span className="text-sm text-gray-500">({training.reviews} avis)</span>
                  </div>
                )}
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{training.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>{training.modality}</span>
                </div>
              </div>
              
              <Button className="w-full bg-blue-900 hover:bg-blue-800 text-white transition-all duration-300 transform group-hover:scale-105">
                Découvrir la formation
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="text-center mt-12">
        <Button variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-50 px-8 py-3">
          Retrouvez les formations du moment
        </Button>
      </div>
    </section>
  );
};

export default FeaturedTrainings;