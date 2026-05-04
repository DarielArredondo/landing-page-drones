import { MessageCircle, Eye, Truck, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';

const HowItWorks = () => {
  const steps = [
    {
      icon: <MessageCircle size={40} />,
      number: "01",
      title: "Consulta Inicial",
      description: "Contáctanos y cuéntanos sobre tu cultivo, extensión y necesidades específicas."
    },
    {
      icon: <Eye size={40} />,
      number: "02",
      title: "Demostración",
      description: "Agenda una demo en tu campo para ver el equipo en acción y resolver dudas."
    },
    {
      icon: <Truck size={40} />,
      number: "03",
      title: "Entrega y Capacitación",
      description: "Recibe tu equipo con capacitación completa para operarlo de manera segura."
    },
    {
      icon: <Headphones size={40} />,
      number: "04",
      title: "Soporte Continuo",
      description: "Accede a soporte técnico 24/7 y mantenimiento preventivo programado."
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            ¿Cómo Funciona?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 max-w-2xl mx-auto"
          >
            Proceso simple en 4 pasos para empezar a usar tecnología de drones
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-full mb-6">
                  {step.icon}
                </div>
                <div className="absolute top-8 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-6xl font-bold text-white/10">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-300">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-primary/30"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
