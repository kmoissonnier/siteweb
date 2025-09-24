import React from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { CheckCircle } from "lucide-react";
import { mockWhyUsPoints } from "../../data/mockData";

const WhyUs = () => {
  return (
    <section className="container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left side - Image */}
        <div className="relative">
          <div 
            className="w-full h-96 bg-cover bg-center rounded-lg shadow-lg"
            style={{ 
              backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')" 
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 to-blue-700/40 rounded-lg"></div>
          </div>
        </div>
        
        {/* Right side - Content */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Pourquoi Lefebvre Dalloz Compétences
          </h2>
          
          <div className="space-y-6">
            {mockWhyUsPoints.map((point, index) => (
              <div key={index} className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-orange-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">{point.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8">
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 transition-all duration-300 transform hover:scale-105">
              Nous découvrir
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;