import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">DA</span>
              </div>
              <span className="text-xl font-bold">
                Drones<span className="text-primary">Agro</span>
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              Tecnología de drones para la agricultura moderna. Optimiza tus cultivos con precisión y eficiencia.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors duration-200 text-sm font-bold">
                FB
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors duration-200 text-sm font-bold">
                IG
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors duration-200 text-sm font-bold">
                X
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors duration-200 text-sm font-bold">
                IN
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors duration-200 text-sm font-bold">
                YT
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li><a href="#services" className="text-gray-400 hover:text-primary transition-colors">Servicios</a></li>
              <li><a href="#catalog" className="text-gray-400 hover:text-primary transition-colors">Catálogo</a></li>
              <li><a href="#benefits" className="text-gray-400 hover:text-primary transition-colors">Beneficios</a></li>
              <li><a href="#testimonials" className="text-gray-400 hover:text-primary transition-colors">Testimonios</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-primary transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Servicios</h3>
            <ul className="space-y-2">
              <li><a href="#catalog" className="text-gray-400 hover:text-primary transition-colors">Venta de Drones</a></li>
              <li><a href="#catalog" className="text-gray-400 hover:text-primary transition-colors">Renta de Equipos</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-primary transition-colors">Mantenimiento</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-primary transition-colors">Capacitación</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-primary transition-colors">Soporte Técnico</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-primary transition-colors">Financiamiento</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Phone className="text-primary mt-1 flex-shrink-0" size={18} />
                <a href="tel:+525512345678" className="text-gray-400 hover:text-primary transition-colors">
                  +52 55 1234 5678
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="text-primary mt-1 flex-shrink-0" size={18} />
                <a href="mailto:ventas@dronesagro.com" className="text-gray-400 hover:text-primary transition-colors">
                  ventas@dronesagro.com
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="text-primary mt-1 flex-shrink-0" size={18} />
                <span className="text-gray-400">
                  Av. Tecnológico 123<br />
                  Guadalajara, Jalisco<br />
                  CP 44100, México
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} DronesAgro. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                Aviso de Privacidad
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                Términos y Condiciones
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                Política de Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
