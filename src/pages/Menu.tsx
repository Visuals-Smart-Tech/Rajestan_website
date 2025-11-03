import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingCart, Sparkles, Flame, Search, X, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/store/useStore';
import { menuItems } from '@/data/menuData';
import { toast } from 'sonner';

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  
  const { addToCart, toggleFavorite, favorites } = useStore();

  const categories = ['All', ...Array.from(new Set(menuItems.map((item) => item.category)))];

  const filteredItems = menuItems.filter((item) => {
    const categoryMatch = selectedCategory === 'All' || item.category === selectedCategory;
    const filterMatch =
      !selectedFilter ||
      (selectedFilter === 'veg' && item.isVeg) ||
      (selectedFilter === 'non-veg' && !item.isVeg) ||
      (selectedFilter === 'spicy' && item.isSpicy);
    const searchMatch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const priceMatch = 
      priceRange === 'all' ||
      (priceRange === 'budget' && item.price < 200) ||
      (priceRange === 'medium' && item.price >= 200 && item.price < 400) ||
      (priceRange === 'premium' && item.price >= 400);
    return categoryMatch && filterMatch && searchMatch && priceMatch;
  });

  const handleAddToCart = (item: typeof menuItems[0]) => {
    addToCart(item);
    toast.success(`Added ${item.name} to cart!`);
  };

  const handleToggleFavorite = (id: string) => {
    toggleFavorite(id);
    const isFavorite = favorites.includes(id);
    toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites!');
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-4">
            Our <span className="text-primary">Royal Menu</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our carefully curated selection of authentic Rajasthani delicacies
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 space-y-4"
        >
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search dishes, ingredients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-12 py-4 rounded-full border-2 border-primary/20 bg-background focus:border-primary focus:outline-none text-foreground transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded-full transition-colors"
                >
                  <X className="h-5 w-5 text-muted-foreground" />
                </button>
              )}
            </div>
          </div>

          {/* Filter Toggle Button */}
          <div className="flex justify-center">
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10"
            >
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </Button>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden space-y-4"
              >
                {/* Category Filters */}
                <div>
                  <p className="text-sm font-semibold text-foreground mb-3 text-center">Categories</p>
                  <div className="flex flex-wrap gap-3 justify-center">
                    {categories.map((category) => (
                      <Button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        variant={selectedCategory === category ? 'default' : 'outline'}
                        size="sm"
                        className={
                          selectedCategory === category
                            ? 'gradient-royal text-white shadow-royal'
                            : 'border-primary text-primary hover:bg-primary/10'
                        }
                      >
                        {category}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Type Filters */}
                <div>
                  <p className="text-sm font-semibold text-foreground mb-3 text-center">Dietary Preferences</p>
                  <div className="flex flex-wrap gap-3 justify-center">
                    {[
                      { value: 'veg', label: 'Vegetarian', icon: '🌱' },
                      { value: 'non-veg', label: 'Non-Veg', icon: '🍖' },
                      { value: 'spicy', label: 'Spicy', icon: '🌶️' },
                    ].map((filter) => (
                      <Button
                        key={filter.value}
                        onClick={() =>
                          setSelectedFilter(selectedFilter === filter.value ? null : filter.value)
                        }
                        variant={selectedFilter === filter.value ? 'default' : 'outline'}
                        size="sm"
                        className={
                          selectedFilter === filter.value
                            ? 'bg-secondary text-white'
                            : 'border-secondary text-secondary hover:bg-secondary/10'
                        }
                      >
                        <span className="mr-2">{filter.icon}</span>
                        {filter.label}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Price Range Filter */}
                <div>
                  <p className="text-sm font-semibold text-foreground mb-3 text-center">Price Range</p>
                  <div className="flex flex-wrap gap-3 justify-center">
                    {[
                      { value: 'all', label: 'All Prices' },
                      { value: 'budget', label: 'Under ₹200' },
                      { value: 'medium', label: '₹200 - ₹400' },
                      { value: 'premium', label: 'Above ₹400' },
                    ].map((range) => (
                      <Button
                        key={range.value}
                        onClick={() => setPriceRange(range.value)}
                        variant={priceRange === range.value ? 'default' : 'outline'}
                        size="sm"
                        className={
                          priceRange === range.value
                            ? 'bg-primary text-white'
                            : 'border-primary/50 text-foreground hover:bg-primary/10'
                        }
                      >
                        {range.label}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Clear All Filters */}
                {(selectedCategory !== 'All' || selectedFilter || priceRange !== 'all' || searchQuery) && (
                  <div className="text-center pt-2">
                    <Button
                      onClick={() => {
                        setSelectedCategory('All');
                        setSelectedFilter(null);
                        setPriceRange('all');
                        setSearchQuery('');
                      }}
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      Clear All Filters
                    </Button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Menu Items Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory + selectedFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -8 }}
              >
                <Card className="overflow-hidden glass-card shadow-soft hover:shadow-royal transition-all duration-300 group h-full">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-accent/80 to-transparent" />
                    
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      {item.isVeg && (
                        <Badge className="bg-green-500 text-white">Veg</Badge>
                      )}
                      {item.isSpicy && (
                        <Badge className="bg-red-500 text-white">
                          <Flame className="h-3 w-3 mr-1" />
                          Spicy
                        </Badge>
                      )}
                    </div>

                    {/* Favorite Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleToggleFavorite(item.id)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm"
                    >
                      <Heart
                        className={`h-5 w-5 ${
                          favorites.includes(item.id)
                            ? 'fill-red-500 text-red-500'
                            : 'text-gray-600'
                        }`}
                      />
                    </motion.button>
                  </div>

                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-heading font-bold text-foreground">
                        {item.name}
                      </h3>
                      <p className="text-primary font-bold text-xl">₹{item.price}</p>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {item.description}
                    </p>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        onClick={() => handleAddToCart(item)}
                        className="w-full gradient-royal text-white shadow-royal group"
                      >
                        <ShoppingCart className="mr-2 h-4 w-4 group-hover:animate-bounce" />
                        Add to Cart
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Sparkles className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-xl text-muted-foreground">No items found with selected filters</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Menu;
