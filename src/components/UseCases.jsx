import { Sprout, Droplets, Map, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const UseCases = () => {
  const useCases = [
    {
      icon: <Droplets size={40} />,
      title: "Fumigación Aérea",
      description: "Aplicación precisa de pesticidas, herbicidas y fungicidas con cobertura uniforme y sin pisoteo del cultivo.",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80"
    },
    {
      icon: <Sprout size={40} />,
      title: "Fertilización",
      description: "Distribución exacta de fertilizantes líquidos y sólidos, optimizando nutrientes según las necesidades del cultivo.",
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80"
    },
    {
      icon: <Map size={40} />,
      title: "Mapeo de Cultivos",
      description: "Generación de mapas de vigor, índices NDVI y análisis multiespectrales para toma de decisiones informadas.",
      image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&q=80"
    },
    {
      icon: <Eye size={40} />,
      title: "Monitoreo y Vigilancia",
      description: "Detección temprana de plagas, enfermedades, estrés hídrico y problemas de riego en tiempo real.",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80"
    }
  ];

  return (
    <section id="use-cases" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Aplicaciones Agrícolas
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
          >
            Soluciones versátiles para cada etapa del ciclo de cultivo
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={useCase.image}
                  alt={useCase.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 bg-primary rounded-lg">
                    {useCase.icon}
                  </div>
                  <h3 className="text-2xl font-bold">{useCase.title}</h3>
                </div>
                <p className="text-gray-200">{useCase.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
