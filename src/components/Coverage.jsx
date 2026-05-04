import { MapPin, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Coverage = () => {
  const states = [
    "Sinaloa", "Jalisco", "Michoacán", "Guanajuato", "Sonora", "Chihuahua",
    "Veracruz", "Puebla", "Estado de México", "Tamaulipas", "Chiapas", "Oaxaca"
  ];

  return (
    <section id="coverage" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Cobertura Nacional
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
          >
            Servicio y soporte técnico en las principales zonas agrícolas de México
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80"
                alt="Mapa de México"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent rounded-2xl"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="text-accent" size={32} />
                  <span className="text-3xl font-bold">12+</span>
                </div>
                <p className="text-lg">Estados con cobertura</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 gap-4">
              {states.map((state, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center space-x-2 bg-gray-50 rounded-lg p-3 hover:bg-primary/10 transition-colors duration-200"
                >
                  <CheckCircle className="text-primary flex-shrink-0" size={20} />
                  <span className="text-gray-700 font-medium">{state}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-8 bg-gradient-to-r from-primary to-green-600 rounded-xl p-6 text-white"
            >
              <h3 className="text-xl font-bold mb-2">¿No ves tu estado?</h3>
              <p className="mb-4">Estamos expandiendo nuestra cobertura constantemente. Contáctanos para conocer disponibilidad en tu zona.</p>
              <a href="#contact" className="inline-block bg-white text-primary font-semibold py-2 px-6 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                Consultar Disponibilidad
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Coverage;
