import React from "react";
import { useAppContext } from ".././hooks/useAppContext";

interface selectCategoryProps {
  selectedCategory?: number;
  setSelectedCategory: (category: number) => void;
}

const SelectCategory: React.FC<selectCategoryProps> = ({
  selectedCategory,
  setSelectedCategory,
}) => {
  const categories = useAppContext();

  return (
    <select
      id="category-select"
      name="categoryID"
      value={selectedCategory}
      onChange={(e) => setSelectedCategory(Number(e.target.value))}
    >
      <option value={0}>בחר קטגוריה לסינון</option>
      {categories.map((cat) => (
        <option key={cat.id} value={cat.id}>
          {cat.name}
        </option>
      ))}
    </select>
  );
};

export default SelectCategory;
