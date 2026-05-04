import { ShoppingCart, Calendar, Wrench, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      icon: <ShoppingCart size={40} />,
      title: "Venta de Drones",
      description: "Equipos de última generación con garantía completa y soporte técnico. Financiamiento disponible.",
      features: ["Garantía 12 meses", "Soporte técnico", "Financiamiento"]
    },
    {
      icon: <Calendar size={40} />,
      title: "Renta de Drones",
      description: "Alquila equipos por día, semana o mes. Ideal para temporadas específicas o pruebas.",
      features: ["Desde $220 USD/día", "Seguro incluido", "Sin compromiso"]
    },
    {
      icon: <Wrench size={40} />,
      title: "Mantenimiento",
      description: "Servicio técnico especializado, calibración y reparación de equipos con refacciones originales.",
      features: ["Técnicos certificados", "Refacciones originales", "Servicio a domicilio"]
    },
    {
      icon: <GraduationCap size={40} />,
      title: "Capacitación",
      description: "Cursos completos de operación, mantenimiento y normativa. Certificación oficial incluida.",
      features: ["Curso 3 días", "Certificado oficial", "Práctica en campo"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Nuestros Servicios
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
          >
            Soluciones completas para todas tus necesidades agrícolas
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-primary mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-secondary mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-700">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
