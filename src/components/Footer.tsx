import { Facebook, Instagram, Youtube, Linkedin } from "lucide-react";
const Footer = () => {
  return <footer className="bg-blue-900 text-white">
      {/* Section supérieure avec liens utiles */}
      <div className="px-6 py-[32px] my-[22px]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-4">
                <div className="w-5 h-5 border-2 border-white rounded-full flex items-center justify-center">
                  <span className="text-xs">i</span>
                </div>
                <span className="text-sm">Centre d'aide</span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-5 h-5 border border-white rounded flex items-center justify-center">
                  <div className="w-2 h-2 bg-white"></div>
                </div>
                <span className="text-sm">Trouver une caisse</span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-5 h-5 border border-white rounded flex items-center justify-center">
                  <div className="w-3 h-2 border border-white rounded-sm"></div>
                </div>
                <span className="text-sm">Sourds et malentendants</span>
              </div>
            </div>
            
            <button className="border border-white rounded-full px-6 py-2 text-sm hover:bg-white hover:text-blue-900 transition-colors">
              Télécharger l'application
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Section parrainage */}
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 border border-white rounded flex items-center justify-center flex-shrink-0 mt-1">
                <div className="w-4 h-4 border border-white rounded"></div>
              </div>
              <div>
                <h3 className="font-medium mb-2">Parrainez un proche et profitez ensemble d'avantages</h3>
                <button className="text-sm underline hover:no-underline">
                  Découvrir notre offre →
                </button>
              </div>
            </div>

            {/* Section newsletter */}
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 border border-white rounded flex items-center justify-center flex-shrink-0 mt-1">
                <div className="w-4 h-3 border border-white rounded-sm"></div>
              </div>
              <div className="flex-1">
                <h3 className="font-medium mb-4">Abonnez-vous à notre newsletter pour ne rien manquer de nos actualités</h3>
                <div className="flex space-x-3">
                  <input type="email" placeholder="Votre adresse e-mail" className="flex-1 px-4 py-2 rounded text-gray-900 text-sm" />
                  <button className="bg-transparent border border-white rounded px-6 py-2 text-sm hover:bg-white hover:text-blue-900 transition-colors">
                    Valider
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Liens légaux */}
          <div className="mt-8 pt-6 border-t border-blue-800">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <a href="#" className="block hover:underline">Mentions légales</a>
                <a href="#" className="block hover:underline">Tarifs et conditions générales</a>
                <a href="#" className="block hover:underline">Guides et informations réglementaires</a>
                <a href="#" className="block hover:underline">Protection des données</a>
              </div>
              <div className="space-y-2">
                <a href="#" className="block hover:underline">Gestion des cookies</a>
                <a href="#" className="block hover:underline">Fraude et sécurité bancaire</a>
                <a href="#" className="block hover:underline">VDP</a>
                <a href="#" className="block hover:underline">Accessibilité</a>
                <a href="#" className="block hover:underline">Déclaration d'accessibilité : partiellement conforme</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section inférieure avec logo et réseaux sociaux */}
      <div className="bg-white text-gray-900 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img alt="Crédit Mutuel" src="/lovable-uploads/aad76855-627d-4007-a079-352218d24e49.png" className="h-8 object-scale-down" />
            <span className="text-sm text-gray-600">Une banque qui appartient à ses clients, ça change tout.</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <Facebook className="w-5 h-5 text-blue-600 hover:text-blue-800 cursor-pointer" />
              <Instagram className="w-5 h-5 text-pink-600 hover:text-pink-800 cursor-pointer" />
              <Youtube className="w-5 h-5 text-red-600 hover:text-red-800 cursor-pointer" />
              <Linkedin className="w-5 h-5 text-blue-700 hover:text-blue-900 cursor-pointer" />
            </div>
            
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;