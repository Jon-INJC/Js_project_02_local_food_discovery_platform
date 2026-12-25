// context/MenuContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { RestaurantContext } from "./restaurantContextProvider";
import { getRestaurantMenuItems } from "../api/menuAPI";

const MenuContext = createContext();

export function MenuProvider({ children }) {
  const { restaurant } = useContext(RestaurantContext);
  const [menuItems, setMenuItems] = useState([]);
  const [likeCount, setLikeCount] = useState(0);
  const [todaysSpecial, setTodaysSpecial] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchMenuItems = async () => {
    const restaurantId = restaurant?._id;
    if (!restaurantId) return;

    setLoading(true);
    try {
      const response = await getRestaurantMenuItems(restaurantId);
      setMenuItems(response.items || []);
      setLikeCount(response.totalLikes || 0);
      setTodaysSpecial(response.todaySpecial || null);
    } catch (err) {
      console.error("Failed to load menu items:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenuItems();
  }, [restaurant]);

  return (
    <MenuContext.Provider
      value={{
        menuItems,
        setMenuItems,
        likeCount,
        setLikeCount,
        todaysSpecial,
        setTodaysSpecial,
        loading,
        refetchMenu: fetchMenuItems,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
}

export function useMenu() {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error("useMenu must be used within a MenuProvider");
  }
  return context;
}
