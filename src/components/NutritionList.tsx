import { useEffect, useState, useMemo } from "react";
import { getNutrition } from "../services/api";
import NutritionItem from "./NutritionItem";
import type { Nutrition } from "../types/Nutrition";
import AddNutrition from "./AddNutrition";

const NutritionList = () => {
  const [list, setList] = useState<Nutrition[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await getNutrition();
    setList(res.data);
  };

  const handleAdd = (item: Nutrition) => {
    setList((prev) => [...prev, item]);
  };

  const handleDelete = (id: number) => {
    setList((prev) => prev.filter((item) => item.id !== id));
  };

  const totalCalories = useMemo(() => {
    return list.reduce((sum, item) => sum + item.calories, 0);
  }, [list]);

  return (
    <div>
      <h2>Total Calories: {totalCalories}</h2>

      <ul>
        {list.map((item) => (
          <NutritionItem
            key={item.id}
            item={item}
            onDelete={handleDelete}
          />
        ))}
      </ul>

      {/* Add Form */}
      <AddNutrition onAdd={handleAdd} />
    </div>
  );
};

export default NutritionList;