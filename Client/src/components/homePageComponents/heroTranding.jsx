import { useState, useEffect } from "react";
import { getRecentMenuItems } from "../../api/analyticsAPI";
import { getMenuItems } from "../../api/menuAPI";
import { getRestaurant } from "../../api/restaurantAPI";

function generateRandomIndex(length) {
  return Math.floor(Math.random() * length);
}

function HeroTrending() {
  const [trending, setTreanding] = useState({});
  const [restaurant, setRestaurant] = useState({});

  useEffect(() => {
  let cancelled = false;

  async function loadTrending() {
    try {
      const recent = await getRecentMenuItems();
      if (!Array.isArray(recent) || recent.length === 0) return;

      const randomEvent = recent[generateRandomIndex(recent.length)];
      if (!randomEvent?.menuItemId) return;

      const menuItem = await getMenuItems(randomEvent.menuItemId);
      if (cancelled || !menuItem) return;
      setTreanding(menuItem);

      if (!menuItem.restaurantId) return;
      const rest = await getRestaurant(menuItem.restaurantId);
      if (!cancelled && rest) {
        setRestaurant(rest);
      }
    } catch (err) {
      if (!cancelled) console.error(err);
    }
  }

  loadTrending();
  return () => {
    cancelled = true;
  };
}, []);

  return (
    <div className="relative">
      <img src={restaurant.coverImage} alt="Restaurant cover image" className="w-100 h-125 object-cover" />

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-[80%] bg-surface flex items-center space-x-3 px-6 py-2 rounded-sm border-2 border-solid border-outline-variant  shadow-xl md:w-[55%] md:left-1/6 md:-bottom-8">
        <div>
          <img src={trending.image} alt="menu image" className="w-12 h-12 object-cover" />
        </div>

        <div className="flex flex-col md:text-xs">
          <p className="text-primary font-bold">TRENDING NOW</p>
          <p className="text-on-surface font-bold text-sm font-main-header">
            {trending.name}
          </p>
          <p className="text-secondary">
            {restaurant.name} • ${trending.price}
          </p>
        </div>
      </div>
    </div>
  );
}

export default HeroTrending;
