import React from 'react';

export default function MenuItemCard({ item, onSelect }) {
  const {
    name,
    price,
    calories,
    rating,
    isPopular,
    description,
    image
  } = item;

  return (
    <div 
      onClick={() => onSelect(item)}
      className="group relative bg-slate-900/90 dark:bg-slate-900/90 border border-slate-800 hover:border-red-500/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-red-500/10 transition-all duration-300 flex flex-col justify-between cursor-pointer"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          {isPopular ? (
            <span className="bg-red-600 text-white text-[10px] font-mono font-black uppercase px-2.5 py-1 rounded-full shadow-md">
              🔥 Drive-Thru Bestseller
            </span>
          ) : <div />}

          <div className="bg-slate-950/80 backdrop-blur-md border border-amber-500/30 px-2 py-0.5 rounded-full flex items-center gap-1 text-[11px] font-mono text-amber-400 font-bold">
            <span>★</span>
            <span>{rating}</span>
          </div>
        </div>

        {/* Calories Tag */}
        <div className="absolute bottom-3 left-3 text-[11px] font-mono text-slate-300 bg-slate-950/75 backdrop-blur-sm px-2 py-0.5 rounded-md">
          {calories} Cal
        </div>
      </div>

      {/* Item Body Content */}
      <div className="p-4 flex flex-col justify-between flex-1 gap-3">
        <div>
          <h3 className="font-extrabold text-slate-100 text-base leading-tight group-hover:text-red-400 transition-colors line-clamp-1 mb-1.5">
            {name}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>

        {/* Price & Kiosk CTA Button */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 mt-auto">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-slate-500">STARTING AT</span>
            <span className="text-lg font-black font-mono text-amber-400 leading-none">
              ${price.toFixed(2)}
            </span>
          </div>

          <button 
            type="button"
            className="px-3.5 py-2 rounded-xl bg-red-600 group-hover:bg-red-500 text-white font-mono text-xs font-bold shadow-md shadow-red-600/20 flex items-center gap-1 transition-all group-hover:scale-105"
          >
            <span>Customize</span>
            <span>+</span>
          </button>
        </div>
      </div>
    </div>
  );
}
