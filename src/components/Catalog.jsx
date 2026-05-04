import { Clock, Layers, Droplet, Radio } from 'lucide-react';
import { motion } from 'framer-motion';
import { drones } from '../data/drones';

const Catalog = () => {
  return (
    <section id="catalog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Catálogo de Drones
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
          >
            Equipos profesionales para cada tipo de operación agrícola
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {drones.map((drone, index) => (
            <motion.div
              key={drone.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={drone.image}
                  alt={drone.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {drone.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-secondary mb-4">{drone.name}</h3>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-start space-x-2">
                    <Clock className="text-primary mt-1" size={18} />
                    <div>
                      <div className="text-xs text-gray-500">Autonomía</div>
                      <div className="text-sm font-semibold text-gray-800">{drone.specs.autonomy}</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Layers className="text-primary mt-1" size={18} />
                    <div>
                      <div className="text-xs text-gray-500">Cobertura</div>
                      <div className="text-sm font-semibold text-gray-800">{drone.specs.coverage}</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Droplet className="text-primary mt-1" size={18} />
                    <div>
                      <div className="text-xs text-gray-500">
                        {drone.specs.tankCapacity ? 'Tanque' : 'Cámara'}
                      </div>
                      <div className="text-sm font-semibold text-gray-800">
                        {drone.specs.tankCapacity || drone.specs.camera}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Radio className="text-primary mt-1" size={18} />
                    <div>
                      <div className="text-xs text-gray-500">Alcance</div>
                      <div className="text-sm font-semibold text-gray-800">{drone.specs.range}</div>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4 mb-4">
                  <ul className="space-y-2">
                    {drone.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-700">
                        <span className="text-primary mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-4 border-t mb-4">
                  <div>
                    <div className="text-sm text-gray-500">Venta</div>
                    <div className="text-lg font-bold text-secondary">{drone.price}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500">Renta</div>
                    <div className="text-lg font-bold text-primary">{drone.rental}</div>
                  </div>
                </div>

                <a href="#contact" className="btn-primary w-full text-center block">
                  Solicitar Cotización
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Catalog;
