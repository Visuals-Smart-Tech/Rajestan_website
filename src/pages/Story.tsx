import { motion } from 'framer-motion';
import { Award, Heart, Users, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import heritageScene from '@/assets/heritage-scene.jpg';
import foodThali from '@/assets/food-thali.jpg';

const Story = () => {
  const timeline = [
    {
      year: '1998',
      title: 'The Beginning',
      description: 'Started as a small family kitchen serving authentic Rajasthani recipes passed down through generations.',
    },
    {
      year: '2005',
      title: 'Growing Recognition',
      description: 'Awarded "Best Traditional Restaurant" by Rajasthan Tourism Board.',
    },
    {
      year: '2012',
      title: 'Expansion',
      description: 'Opened our flagship location in the heart of Jaipur, bringing royal dining to more guests.',
    },
    {
      year: '2020',
      title: 'Modern Heritage',
      description: 'Blending traditional recipes with contemporary techniques while preserving authentic flavors.',
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'Every dish is crafted with love and dedication to culinary excellence',
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'We source only the finest ingredients from trusted local suppliers',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building lasting relationships with our guests and local farmers',
    },
    {
      icon: Sparkles,
      title: 'Innovation',
      description: 'Honoring tradition while embracing modern culinary techniques',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative h-96 mb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heritageScene})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-accent/90 to-accent/70" />
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-accent-foreground mb-4">
              Our <span className="text-primary">Journey</span>
            </h1>
            <p className="text-xl text-accent-foreground/90 max-w-2xl mx-auto">
              Crafted with Tradition, Served with Passion
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Story Section */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-4xl font-heading font-bold text-foreground">
                A Legacy of <span className="text-primary">Royal Flavors</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Royal Rasoi was born from a deep passion for preserving the authentic culinary traditions of Rajasthan. What started as a small family kitchen in 1998 has grown into a beloved destination for food enthusiasts from around the world.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our founder, inspired by recipes from the royal kitchens of Rajasthan, dedicated years to perfecting each dish. Today, we continue that legacy, using traditional cooking methods and the finest local ingredients to create an unforgettable dining experience.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Every meal at Royal Rasoi is a celebration of our heritage, bringing together the warmth of Rajasthani hospitality with the bold, vibrant flavors that define our cuisine.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-royal">
                <img
                  src={foodThali}
                  alt="Traditional Thali"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-accent/50 to-transparent" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-heading font-bold text-center text-foreground mb-12"
          >
            Our <span className="text-primary">Milestones</span>
          </motion.h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20 hidden lg:block" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:text-left lg:pl-12'}`}>
                    <Card className="glass-card shadow-soft hover:shadow-royal transition-all duration-300">
                      <CardContent className="p-6">
                        <h3 className="text-3xl font-heading font-bold text-primary mb-2">
                          {item.year}
                        </h3>
                        <h4 className="text-xl font-heading font-semibold text-foreground mb-2">
                          {item.title}
                        </h4>
                        <p className="text-muted-foreground">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Timeline Dot */}
                  <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-primary border-4 border-background shadow-royal" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-heading font-bold text-center text-foreground mb-12"
          >
            Our <span className="text-primary">Values</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Card className="glass-card shadow-soft hover:shadow-royal transition-all duration-300 h-full">
                  <CardContent className="p-8 text-center">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="inline-block mb-4"
                    >
                      <div className="w-16 h-16 rounded-full gradient-royal flex items-center justify-center mx-auto">
                        <value.icon className="h-8 w-8 text-white" />
                      </div>
                    </motion.div>
                    <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Chef Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
              Meet Our <span className="text-primary">Master Chef</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Chef Vikram Singh brings over 30 years of culinary expertise, having trained in royal kitchens and perfected the art of traditional Rajasthani cuisine. His dedication to authenticity and innovation has made Royal Rasoi a culinary landmark.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-block"
            >
              <div className="w-48 h-48 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto shadow-royal" />
            </motion.div>
          </motion.div>
        </section>
      </div>
    </div>
  );
};

export default Story;
