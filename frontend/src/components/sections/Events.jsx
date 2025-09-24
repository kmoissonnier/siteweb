import React from "react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Calendar, MapPin } from "lucide-react";
import { mockEvents } from "../../data/mockData";

const Events = () => {
  return (
    <section className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Les évènements à venir
        </h2>
        <p className="text-gray-600 text-lg">Découvrez tous nos évènements</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {mockEvents.map((event) => (
          <Card 
            key={event.id} 
            className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-0 shadow-md bg-white"
          >
            <CardContent className="p-6">
              <div className="mb-4">
                <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">
                  {event.type}
                </Badge>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors">
                {event.title}
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-600">
                  <Calendar className="w-5 h-5 text-orange-500" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-600">
                  <MapPin className="w-5 h-5 text-orange-500" />
                  <span>{event.location}</span>
                </div>
              </div>
              
              <div className="mt-6">
                <Button 
                  variant="outline" 
                  className="w-full border-orange-500 text-orange-600 hover:bg-orange-50 transition-all duration-300 transform group-hover:scale-105"
                >
                  S'inscrire à l'événement
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="text-center mt-12">
        <Button variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-50 px-8 py-3">
          Voir tous les évènements
        </Button>
      </div>
    </section>
  );
};

export default Events;