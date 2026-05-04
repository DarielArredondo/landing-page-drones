import { DollarSign, Target, Zap, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const Benefits = () => {
  const benefits = [
    {
      icon: <DollarSign size={48} />,
      title: "Ahorro de Costos",
      description: "Reduce hasta 40% en costos de insumos y mano de obra",
      stats: "40% menos gasto"
    },
    {
      icon: <Target size={48} />,
      title: "Precisión Exacta",
      description: "Aplicación precisa con GPS RTK, sin desperdicio de productos",
      stats: "±5cm precisión"
    },
    {
      icon: <Zap size={48} />,
      title: "Cobertura Rápida",
      description: "Cubre hasta 80 hectáreas por día vs 8-10 manual",
      stats: "10x más rápido"
    },
    {
      icon: <Users size={48} />,
      title: "Menos Mano de Obra",
      description: "Un operador puede hacer el trabajo de 10 personas",
      stats: "90% menos personal"
    }
  ];

  return (
    <section id="benefits" className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Beneficios Comprobados
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
          >
            Resultados reales que impactan directamente en tu rentabilidad
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center group hover:-translate-y-2"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">{benefit.title}</h3>
              <p className="text-gray-600 mb-4">{benefit.description}</p>
              <div className="text-2xl font-bold text-primary">{benefit.stats}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">2-3 años</div>
              <div className="text-gray-600">Retorno de inversión promedio</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">30-50%</div>
              <div className="text-gray-600">Aumento en productividad</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">24/7</div>
              <div className="text-gray-600">Soporte técnico disponible</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;
