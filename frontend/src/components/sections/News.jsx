import React from "react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import { mockNews } from "../../data/mockData";

const News = () => {
  return (
    <section className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Découvrez notre actualité
        </h2>
        <p className="text-gray-600 text-lg">
          Découvrez toute l'actualité Lefebvre Dalloz Compétences
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockNews.map((article) => (
          <Card 
            key={article.id} 
            className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-0 shadow-md bg-white overflow-hidden"
          >
            <div className="relative overflow-hidden">
              <img 
                src={article.image} 
                alt={article.title}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute top-4 left-4">
                <Badge className="bg-orange-500 hover:bg-orange-600 text-white">
                  {article.category}
                </Badge>
              </div>
            </div>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 line-clamp-3 group-hover:text-orange-600 transition-colors">
                {article.title}
              </h3>
              
              <div className="flex items-center justify-between">
                <Button 
                  variant="ghost" 
                  className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 p-0 h-auto"
                >
                  Lire l'article
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="text-center mt-12">
        <Button variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-50 px-8 py-3">
          Tous nos articles
        </Button>
      </div>
    </section>
  );
};

export default News;