import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const CategoryContext = createContext();

const API = "http://10.0.2.2:5000/api";

const CATEGORY_IMAGES = {
  smartphones: "https://cdn-icons-png.flaticon.com/512/545/545245.png",
  laptops: "https://cdn-icons-png.flaticon.com/512/3659/3659899.png",
  audio: "https://cdn-icons-png.flaticon.com/512/727/727245.png",
  footwear: "https://cdn-icons-png.flaticon.com/512/892/892458.png",
  gaming: "https://cdn-icons-png.flaticon.com/512/808/808439.png",
  televisions: "https://cdn-icons-png.flaticon.com/512/3659/3659898.png",
  "home-appliances": "https://cdn-icons-png.flaticon.com/512/869/869636.png",
  wearables: "https://cdn-icons-png.flaticon.com/512/3082/3082038.png",
  cameras: "https://cdn-icons-png.flaticon.com/512/2920/2920329.png",
};

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await axios.get(`${API}/products/categories`);
      const formatted = res.data.data.map((name, index) => ({
        id: index + 1,
        name,
        image:
          CATEGORY_IMAGES[name] ||
          "https://cdn-icons-png.flaticon.com/512/1828/1828817.png",
      }));
      setCategories(formatted);
      setLoading(false);
    };

    fetchCategories();
  }, []);

  return (
    <CategoryContext.Provider value={{ categories, loading }}>
      {children}
    </CategoryContext.Provider>
  );
};
