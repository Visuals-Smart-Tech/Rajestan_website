import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Sparkles, Award, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import heroBg from '@/assets/hero-bg.jpg';
import foodThali from '@/assets/food-thali.jpg';
import foodLaalMaas from '@/assets/food-laal-maas.jpg';
import foodDalBaati from '@/assets/food-dal-baati.jpg';
import heritageScene from '@/assets/heritage-scene.jpg';

const Home = () => {
  const featuredDishes = [
    { name: 'Royal Thali', image: foodThali, price: '₹450' },
    { name: 'Laal Maas', image: foodLaalMaas, price: '₹550' },
    { name: 'Dal Baati Churma', image: foodDalBaati, price: '₹380' },
  ];

  const stats = [
    { icon: Award, label: 'Years of Excellence', value: '25+' },
    { icon: Users, label: 'Happy Customers', value: '50K+' },
    { icon: Sparkles, label: 'Signature Dishes', value: '100+' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Redesigned */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden text-center bg-cover bg-center" 
        style={{ backgroundImage: `url(${heroBg})` }}>
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-maroon/80 via-maroon/60 to-maroon/90" />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 flex flex-col items-center justify-center space-y-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Sparkles className="h-10 w-10 text-gold mb-4 mx-auto" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-cream leading-tight"
          >
            A Taste of
            <span className="text-white bg-clip-text bg-gradient-to-r from-gold to-cream">
              Royal Rajasthan
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-cream/80 font-light max-w-2xl"
          >
            Where centuries-old culinary traditions meet contemporary elegance
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4 pt-4"
          >
            <Link to="/menu">
              <Button
                size="lg"
                className="bg-gradient-to-r from-gold to-yellow-400 text-maroon hover:opacity-90 text-lg px-8 py-5 font-medium rounded-xl shadow-lg"
              >
                Explore Menu
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-gold text-cream hover:bg-gold/10 text-lg px-8 py-5 rounded-xl font-medium"
              >
                Book a Table
              </Button>
            </Link>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <ChevronRight className="h-6 w-6 text-gold rotate-90" />
          </motion.div>
        </div>
      </section>


      
      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass-card shadow-soft hover:shadow-royal transition-all duration-300">
                  <CardContent className="p-8 text-center">
                    <stat.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-4xl font-heading font-bold text-primary mb-2">
                      {stat.value}
                    </h3>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Featured Delicacies
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Handpicked specialties that define our culinary excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish, index) => (
              <motion.div
                key={dish.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <Card className="overflow-hidden glass-card shadow-soft hover:shadow-royal transition-all duration-300 group">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-accent/80 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-heading font-bold text-white mb-1">
                        {dish.name}
                      </h3>
                      <p className="text-primary text-xl font-semibold">{dish.price}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/menu">
              <Button size="lg" className="gradient-royal text-white shadow-royal">
                View Full Menu
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Heritage Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
                Our <span className="text-primary">Heritage</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                For over 25 years, Royal Rasoi has been preserving and celebrating the rich culinary traditions of Rajasthan. Our recipes are passed down through generations, each dish telling a story of royal kitchens and desert flavors.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We source the finest ingredients from local farmers and artisans, ensuring every meal is an authentic journey through the vibrant culture of our land.
              </p>
              <Link to="/story">
                <Button className="gradient-royal text-white shadow-royal">
                  Discover Our Journey
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-royal">
                <img
                  src={heritageScene}
                  alt="Heritage"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-accent/50 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Special Offers Section - NEW */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Special <span className="text-primary">Offers</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Limited time deals on our royal delicacies
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: 'Lunch Special',
                offer: '20% OFF',
                description: 'On all lunch items between 12 PM - 3 PM',
                color: 'from-primary to-secondary',
              },
              {
                title: 'Weekend Feast',
                offer: 'Buy 2 Get 1',
                description: 'Free dessert with any two main courses',
                color: 'from-secondary to-primary',
              },
            ].map((offer, index) => (
              <motion.div
                key={offer.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className={`glass-card shadow-royal overflow-hidden bg-gradient-to-br ${offer.color}`}>
                  <CardContent className="p-8 text-center text-white">
                    <Sparkles className="h-12 w-12 mx-auto mb-4" />
                    <h3 className="text-3xl font-heading font-bold mb-2">{offer.title}</h3>
                    <p className="text-5xl font-heading font-bold mb-4">{offer.offer}</p>
                    <p className="text-lg opacity-90">{offer.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              What Our Guests Say
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya Sharma',
                text: 'The most authentic Rajasthani food I have ever tasted! Every dish was a masterpiece.',
              },
              {
                name: 'Rahul Verma',
                text: 'Royal Rasoi brings back memories of my grandmother\'s kitchen. Simply outstanding!',
              },
              {
                name: 'Anjali Singh',
                text: 'An unforgettable dining experience. The ambiance and flavors are truly royal.',
              },
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass-card shadow-soft hover:shadow-royal transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Sparkles key={i} className="h-5 w-5 text-primary fill-primary" />
                      ))}
                    </div>
                    <p className="text-muted-foreground italic mb-4">"{testimonial.text}"</p>
                    <p className="font-heading font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;