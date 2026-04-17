import { deleteNutrition } from "../services/api";
import type { Nutrition } from "../types/Nutrition";

const NutritionItem = ({ item, onDelete }: any) => {
  const handleDelete = async () => {
    await deleteNutrition(item.id);
    onDelete(item.id);
  };

  return (
    <li>
      {item.foodName} - {item.calories} cal - {item.protein}g protein
      <button onClick={handleDelete}>Delete</button>
    </li>
  );
};

export default NutritionItem;