import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { specialItems } from '@/data/menuData';

const Specials = () => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            className="inline-block mb-4"
          >
            <Sparkles className="h-16 w-16 text-primary mx-auto" />
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-4">
            This Week's <span className="text-gradient">Royal Picks</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Exclusive signature dishes curated by our master chefs
          </p>
        </motion.div>

        {/* Specials Grid */}
        <div className="space-y-16">
          {specialItems.map((special, index) => (
            <motion.div
              key={special.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="overflow-hidden glass-card shadow-royal">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                  {/* Image */}
                  <motion.div
                    className={`relative h-80 lg:h-full overflow-hidden ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                  >
                    <img
                      src={special.image}
                      alt={special.name}
                      className="w-full h-full object-cover"
                      style={{
                        transform: `perspective(1000px) rotateY(${index % 2 === 0 ? '5deg' : '-5deg'})`,
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20" />
                    
                    {/* Floating Badge */}
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute top-6 left-6"
                    >
                      <Badge className="gradient-royal text-white px-4 py-2 text-lg shadow-royal">
                        Chef's Special
                      </Badge>
                    </motion.div>
                  </motion.div>

                  {/* Content */}
                  <div className={`p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    <motion.div
                      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
                          {special.name}
                        </h2>
                        <p className="text-2xl font-bold text-primary">₹{special.price}</p>
                      </div>

                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {special.description}
                      </p>

                      <div className="space-y-3">
                        <div>
                          <h3 className="text-sm font-heading font-semibold text-primary uppercase tracking-wider mb-2">
                            Origin Story
                          </h3>
                          <p className="text-muted-foreground italic">{special.origin}</p>
                        </div>

                        <div>
                          <h3 className="text-sm font-heading font-semibold text-primary uppercase tracking-wider mb-2">
                            Key Ingredients
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {special.ingredients.map((ingredient) => (
                              <Badge
                                key={ingredient}
                                variant="outline"
                                className="border-secondary text-secondary"
                              >
                                {ingredient}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="pt-4"
                      >
                        <button className="px-8 py-4 gradient-royal text-white rounded-lg shadow-royal font-semibold text-lg hover:shadow-glow transition-all duration-300">
                          Order Now
                        </button>
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Background Decoration */}
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="fixed top-1/2 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="fixed bottom-20 left-10 w-80 h-80 bg-secondary/5 rounded-full blur-3xl -z-10"
        />
      </div>
    </div>
  );
};

export default Specials;
