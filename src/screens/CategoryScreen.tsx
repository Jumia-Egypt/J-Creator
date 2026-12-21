import React from 'react';
import { useStore } from '../Store';
import { categories } from '../data';
import { motion } from 'motion/react';
import { Smartphone, Laptop, Watch, Headphones, Tablet, Camera, Tv, Speaker, Blend, Microwave, WashingMachine, Ear, Plug, Car, BatteryCharging, Cable, ChevronRight, ArrowLeft } from 'lucide-react';
import { useT } from '../i18n';

// AirPods-style earbuds (lucide has no earbuds icon): a pair of buds, each a round head with a straight stem; the stems stay apart.
const Earbuds = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 8A3.5 3.5 0 0 1 10 8V17.5A1 1 0 0 1 8 17.5V11.2A3.5 3.5 0 0 1 3 8Z" />
    <path d="M21 8A3.5 3.5 0 0 0 14 8V17.5A1 1 0 0 0 16 17.5V11.2A3.5 3.5 0 0 0 21 8Z" />
  </svg>
);

const icons = {
  Earbuds,
  Smartphone, Laptop, Watch, Headphones, Tablet, Camera, Tv, Speaker, Blend, Microwave, WashingMachine,
  Ear, Plug, Car, BatteryCharging, Cable
};

// Shows the main categories, or (on the 'sub-category' step) the choices
// inside the category that was picked, e.g. Phones / Accessories.
export const CategoryScreen = () => {
  const { t } = useT();
  const { currentView, selectedCategory, setSelectedCategory, setCurrentView } = useStore();

  const isSub = currentView === 'sub-category';
  // The parent is the picked category, or the parent of the picked child when
  // the vendor comes back here from a later step.
  const parent = isSub
    ? categories.find(c => c.id === selectedCategory || c.children?.some(ch => ch.id === selectedCategory))
    : undefined;
  const list = isSub ? (parent?.children ?? []) : categories;

  const handleSelect = (id: string) => {
    const cat = list.find(c => c.id === id);
    setSelectedCategory(id);
    if (!isSub && cat?.children?.length) {
      setCurrentView('sub-category');
      return;
    }
    setCurrentView('device-type');
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', bounce: 0.3 } }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      exit="hidden"
      className="max-w-none mx-auto w-full pt-8"
    >
      <motion.div variants={item} className="mb-12">
        {isSub && (
          <button
            onClick={() => setCurrentView('category')}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-gray-900 text-sm font-bold mb-6 transition-colors bg-white px-4 py-2 rounded-xl border border-gray-200/60 shadow-sm hover:shadow-md"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" /> {t('category.back', 'Back to Categories')}
          </button>
        )}
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
          {isSub ? (parent?.name ?? 'Select Category') : 'Select Category'}
        </h2>
        <p className="text-gray-500 font-medium">
          {isSub
            ? t('category.subDesc', 'Choose the type of product.')
            : 'Choose a primary product category to configure its catalog variants.'}
        </p>
      </motion.div>

      <motion.div variants={container} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {list.map((cat) => {
          const IconComponent = icons[cat.icon as keyof typeof icons] || Smartphone;
          return (
            <motion.button
              variants={item}
              whileHover={cat.available ? { y: -4, scale: 1.01 } : {}}
              whileTap={cat.available ? { scale: 0.98 } : {}}
              key={cat.id}
              disabled={!cat.available}
              onClick={() => handleSelect(cat.id)}
              className={`relative flex flex-col p-6 rounded-3xl border text-start transition-colors ${
                cat.available
                  ? 'bg-white border-gray-200/60 hover:border-[#F68B1E]/40 hover:shadow-xl hover:shadow-orange-500/5 cursor-pointer group'
                  : 'bg-gray-50 border-gray-100 opacity-60 cursor-not-allowed'
              }`}
            >
              {!cat.available && (
                <div className="absolute top-5 end-5 bg-gray-200/80 text-gray-500 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-widest backdrop-blur-sm">
                  {t('category.soon', 'Soon')}
                </div>
              )}

              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 ${
                cat.available
                  ? 'bg-gradient-to-br from-orange-50 to-orange-100/50 text-[#F68B1E] group-hover:from-[#E87B10] group-hover:to-[#F9A246] group-hover:text-white group-hover:shadow-md'
                  : 'bg-gray-200/50 text-gray-400'
              }`}>
                <IconComponent className="w-7 h-7" />
              </div>

              <div className="flex items-center justify-between w-full mt-auto">
                <span className={`font-bold text-lg ${cat.available ? 'text-gray-900 group-hover:text-[#F68B1E] transition-colors' : 'text-gray-400'}`}>
                  {cat.name}
                </span>
                {cat.available && <ChevronRight className="w-5 h-5 rtl:rotate-180 text-gray-300 group-hover:text-[#F68B1E] transition-colors" />}
              </div>
            </motion.button>
          );
        })}
      </motion.div>
    </motion.div>
  );
};
