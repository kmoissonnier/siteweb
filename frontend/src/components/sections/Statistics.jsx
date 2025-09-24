import React from "react";
import { Card, CardContent } from "../ui/card";
import { Star, BookOpen, Users, Award, TrendingUp } from "lucide-react";
import { mockStatistics } from "../../data/mockData";

const Statistics = () => {
  const stats = [
    {
      icon: BookOpen,
      value: mockStatistics.trainings,
      label: "formations",
      prefix: "Plus de "
    },
    {
      icon: TrendingUp,
      value: mockStatistics.parcours,
      label: "Parcours de formation"
    },
    {
      icon: Award,
      value: mockStatistics.actualiteTrainings,
      label: "formations d'actualité"
    },
    {
      icon: Users,
      value: mockStatistics.intervenants,
      label: "intervenants",
      prefix: "Plus de "
    },
    {
      icon: Star,
      value: mockStatistics.rating,
      label: "Note attribuée par nos clients"
    }
  ];

  return (
    <section className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Nos formations en quelques chiffres
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card 
              key={index} 
              className="text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2 border-0 shadow-md bg-white"
            >
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mb-4">
                  <IconComponent className="w-6 h-6 text-orange-500" />
                </div>
                <div className="text-3xl font-bold text-blue-900 mb-2">
                  {stat.prefix}{stat.value}
                </div>
                <div className="text-gray-600 text-sm font-medium">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default Statistics;