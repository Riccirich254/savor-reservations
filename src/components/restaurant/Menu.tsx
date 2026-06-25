import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Utensils, Leaf, WheatOff } from 'lucide-react';

type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  tags: string[];
};

const menuData: MenuItem[] = [
  // Appetizers
  { id: 1, name: 'Crispy Truffle Fries', description: 'Hand-cut potatoes tossed in truffle oil, parmesan, and fresh herbs.', price: '$12', category: 'appetizers', tags: ['Vegetarian'] },
  { id: 2, name: 'Burrata & Prosciutto', description: 'Creamy burrata, 24-month aged prosciutto, balsamic glaze, and arugula.', price: '$18', category: 'appetizers', tags: ['Gluten-Free'] },
  { id: 3, name: 'Mediterranean Hummus', description: 'Roasted red pepper hummus served with warm house-made pita and crudités.', price: '$14', category: 'appetizers', tags: ['Vegan'] },
  { id: 4, name: 'Grilled Octopus', description: 'Tender octopus, lemon-infused olive oil, smoked paprika, and fingerling potatoes.', price: '$22', category: 'appetizers', tags: ['Gluten-Free'] },
  
  // Mains
  { id: 5, name: 'Pan-Seared Sea Bass', description: 'Wild-caught sea bass, lemon risotto, sautéed asparagus, and beurre blanc.', price: '$34', category: 'mains', tags: ['Gluten-Free'] },
  { id: 6, name: 'Filet Mignon', description: '8oz prime tenderloin, roasted garlic mash, red wine reduction, and baby carrots.', price: '$48', category: 'mains', tags: ['Gluten-Free'] },
  { id: 7, name: 'Eggplant Parmigiana', description: 'Layers of roasted eggplant, buffalo mozzarella, San Marzano tomato sauce.', price: '$26', category: 'mains', tags: ['Vegetarian'] },
  { id: 8, name: 'Wild Mushroom Risotto', description: 'Arborio rice, seasonal wild mushrooms, truffle oil, and aged parmesan.', price: '$28', category: 'mains', tags: ['Vegetarian', 'Gluten-Free'] },
  { id: 9, name: 'Thai Green Curry', description: 'Fresh vegetables, coconut milk, aromatic spices, and jasmine rice.', price: '$24', category: 'mains', tags: ['Vegan', 'Gluten-Free'] },
  
  // Desserts
  { id: 10, name: 'Tiramisu Classico', description: 'Espresso-soaked ladyfingers, mascarpone cream, and Dutch cocoa.', price: '$12', category: 'desserts', tags: ['Vegetarian'] },
  { id: 11, name: 'Molten Lava Cake', description: 'Dark chocolate cake with a molten center, served with vanilla bean gelato.', price: '$14', category: 'desserts', tags: ['Vegetarian'] },
  { id: 12, name: 'Lemon Sorbetti', description: 'Refreshing house-made lemon sorbet with fresh mint garnish.', price: '$10', category: 'desserts', tags: ['Vegan', 'Gluten-Free'] },
  
  // Drinks
  { id: 13, name: 'Old Fashioned', description: 'Bourbon, bitters, orange zest, and a single large ice cube.', price: '$16', category: 'drinks', tags: [] },
  { id: 14, name: 'Espresso Martini', description: 'Vodka, freshly brewed espresso, and coffee liqueur.', price: '$15', category: 'drinks', tags: [] },
  { id: 15, name: 'Virgin Garden Mojito', description: 'Fresh cucumber, mint, lime, and sparkling water.', price: '$12', category: 'drinks', tags: ['Vegan'] },
];

const Menu = () => {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const categories = [
    { id: 'appetizers', name: 'Appetizers' },
    { id: 'mains', name: 'Mains' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'drinks', name: 'Drinks' },
  ];

  const filters = [
    { name: 'Vegan', icon: Leaf, color: 'text-green-600 bg-green-50 border-green-200' },
    { name: 'Gluten-Free', icon: WheatOff, color: 'text-amber-600 bg-amber-50 border-amber-200' },
  ];

  const filterItems = (items: MenuItem[]) => {
    if (!activeFilter) return items;
    return items.filter(item => item.tags.includes(activeFilter));
  };

  return (
    <section id="menu" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Our Selection</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mt-2">The Menu</h2>
          <div className="h-1 w-20 bg-primary mx-auto mt-4" />
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto italic">
            "Simple, seasonal, and sustainable. We source the finest ingredients from local farmers and artisans."
          </p>
        </div>

        {/* Dietary Filters */}
        <div className="flex justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveFilter(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
              activeFilter === null 
              ? 'bg-primary text-primary-foreground border-primary shadow-md' 
              : 'bg-background text-foreground border-border hover:border-primary'
            }`}
          >
            All
          </button>
          {filters.map((filter) => (
            <button
              key={filter.name}
              onClick={() => setActiveFilter(activeFilter === filter.name ? null : filter.name)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                activeFilter === filter.name 
                ? 'bg-primary text-primary-foreground border-primary shadow-md' 
                : 'bg-background text-foreground border-border hover:border-primary'
              }`}
            >
              <filter.icon className="h-3.5 w-3.5" />
              {filter.name}
            </button>
          ))}
        </div>

        <Tabs defaultValue="appetizers" className="w-full">
          <div className="flex justify-center mb-10">
            <TabsList className="bg-secondary/50 p-1 rounded-full h-auto">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat.id}
                  value={cat.id}
                  className="rounded-full px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all uppercase tracking-widest text-xs font-bold"
                >
                  {cat.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {categories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                <AnimatePresence mode="popLayout">
                  {filterItems(menuData.filter(i => i.category === cat.id)).map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="group border-b border-border pb-6 last:border-0"
                    >
                      <div className="flex justify-between items-start gap-4 mb-2">
                        <h3 className="text-xl font-bold font-serif group-hover:text-primary transition-colors flex items-center gap-2">
                          {item.name}
                          <div className="flex gap-1">
                            {item.tags.includes('Vegan') && <Leaf className="h-3 w-3 text-green-600" aria-label="Vegan" />}
                            {item.tags.includes('Gluten-Free') && <WheatOff className="h-3 w-3 text-amber-600" aria-label="Gluten-Free" />}
                          </div>
                        </h3>
                        <span className="text-lg font-bold text-primary">{item.price}</span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {filterItems(menuData.filter(i => i.category === cat.id)).length === 0 && (
                  <div className="col-span-full py-20 text-center">
                    <div className="h-16 w-16 relative overflow-hidden rounded-full border-2 border-muted-foreground/20 mx-auto mb-4 opacity-30">
                      <img 
                        src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/342e719f-1be7-40cf-b757-75ef22d69139/captain-cook-logo-2eeb7fea-1782326055316.webp" 
                        alt="Captain Cook Logo" 
                        className="h-full w-full object-cover grayscale" 
                      />
                    </div>
                    <p className="text-muted-foreground italic">No items found matching your dietary filter for this category.</p>
                  </div>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
        
        <div className="mt-16 text-center">
          <p className="text-muted-foreground text-sm">
            Please inform our staff about any food allergies or dietary requirements before ordering.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Menu;
