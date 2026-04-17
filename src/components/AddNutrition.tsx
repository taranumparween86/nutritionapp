import { useState } from "react";
import { addNutrition } from "../services/api";

const AddNutrition = ({ onAdd }: any) => {
  const [foodName, setFoodName] = useState("");
  const [calories, setCalories] = useState(0);
  const [protein, setProtein] = useState(0);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const newItem = { foodName, calories, protein };
    const res = await addNutrition(newItem);

    onAdd(res.data);

    setFoodName("");
    setCalories(0);
    setProtein(0);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Food Name"
        value={foodName}
        onChange={(e) => setFoodName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Calories"
        value={calories}
        onChange={(e) => setCalories(Number(e.target.value))}
      />
      <input
        type="number"
        placeholder="Protein"
        value={protein}
        onChange={(e) => setProtein(Number(e.target.value))}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default AddNutrition;