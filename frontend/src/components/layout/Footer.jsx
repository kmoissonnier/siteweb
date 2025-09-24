import React from "react";
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Youtube } from "lucide-react";
import { Button } from "../ui/button";

const Footer = () => {
  const footerSections = [
    {
      title: "Nos formations",
      links: [
        "Chiffre",
        "Droit",
        "Technologies numériques",
        "Gestion RH",
        "Soft Skills",
        "QSE",
        "Secteurs et métiers"
      ]
    },
    {
      title: "Services",
      links: [
        "Intra/Sur-mesure",
        "Formations digitales", 
        "Conférences d'actualité",
        "Événements",
        "Certifications",
        "Espace pédagogique"
      ]
    },
    {
      title: "Ressources",
      links: [
        "Catalogues",
        "Actualités",
        "Témoignages",
        "Financement CPF",
        "Nous contacter",
        "Plan du site"
      ]
    },
    {
      title: "À propos",
      links: [
        "Qui sommes-nous ?",
        "Nos centres",
        "Devenir formateur",
        "Carrières",
        "Mentions légales",
        "CGV"
      ]
    }
  ];

  return (
    <footer className="bg-blue-900 text-white">
      {/* Main footer content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Logo and description */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold mb-4">
              Lefebvre Dalloz
              <div className="text-lg font-normal text-gray-300">Compétences</div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Lefebvre Dalloz Compétences : le partenaire de votre formation professionnelle. 
              Organisme de formation de premier plan proposant une vaste gamme de formations 
              professionnelles avec des solutions flexibles.
            </p>
            
            {/* Contact info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="w-5 h-5 text-orange-500" />
                <span>01 84 16 05 05</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="w-5 h-5 text-orange-500" />
                <span>contact@lefebvre-dalloz-competences.fr</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="w-5 h-5 text-orange-500" />
                <span>Paris, Lyon, Rennes, Montpellier...</span>
              </div>
            </div>
          </div>
          
          {/* Footer sections */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold mb-4 text-orange-400">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href="#" 
                      className="text-gray-300 hover:text-white hover:text-orange-400 transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Newsletter signup */}
        <div className="border-t border-blue-800 mt-12 pt-8">
          <div className="max-w-md">
            <h3 className="text-lg font-semibold mb-4 text-orange-400">
              Newsletter
            </h3>
            <p className="text-gray-300 mb-4 text-sm">
              Recevez nos dernières actualités et formations
            </p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-4 py-2 bg-blue-800 border border-blue-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
              />
              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-6">
                S'abonner
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom footer */}
      <div className="border-t border-blue-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-300 text-sm mb-4 md:mb-0">
              © 2025 Lefebvre Dalloz Compétences. Tous droits réservés.
            </div>
            
            {/* Social media links */}
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;