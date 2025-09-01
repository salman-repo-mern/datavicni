import  { useState } from "react";
import "./index.css";

const initialData = {
  fruits: ["Apple", "Banana", "Orange"],
  vegetables: ["Carrot", "Potato", "Spinach"],
};

export default function NestedCheckbox() {
  const [checkedItems, setCheckedItems] = useState({
    fruits: [],
    vegetables: [],
  });

  const [expanded, setExpanded] = useState({
    fruits: true,
    vegetables: true,
  });

  const toggleExpand = (category) => {
    setExpanded((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const allSelected =
    checkedItems.fruits.length === initialData.fruits.length &&
    checkedItems.vegetables.length === initialData.vegetables.length;

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setCheckedItems({
        fruits: [...initialData.fruits],
        vegetables: [...initialData.vegetables],
      });
    } else {
      setCheckedItems({ fruits: [], vegetables: [] });
    }
  };

  const handleCategoryChange = (category, e) => {
    if (e.target.checked) {
      setCheckedItems({
        ...checkedItems,
        [category]: [...initialData[category]],
      });
    } else {
      setCheckedItems({
        ...checkedItems,
        [category]: [],
      });
    }
  };

  const handleItemChange = (category, item, e) => {
    const newSelected = checkedItems[category].includes(item)
      ? checkedItems[category].filter((i) => i !== item)
      : [...checkedItems[category], item];

    setCheckedItems({
      ...checkedItems,
      [category]: newSelected,
    });
  };


  const isIndeterminate = (category) => {
    return (
      checkedItems[category].length > 0 &&
      checkedItems[category].length < initialData[category].length
    );
  };

  return (
    <section id ="card">
    <div className="checkbox-container">
      <label className="checkbox">
        <input
          type="checkbox"
          checked={allSelected}
          onChange={handleSelectAll}
        />
        Select All
      </label>

      {/* Fruits */}
      <div className="category">
        <div className="category-row">
          <label className="checkbox">
            <input
              type="checkbox"
              checked={checkedItems.fruits.length === initialData.fruits.length}
              ref={(el) => {
                if (el) el.indeterminate = isIndeterminate("fruits");
              }}
              onChange={(e) => handleCategoryChange("fruits", e)}
            />
            Fruits
          </label>
          <button className="toggle-btn" onClick={() => toggleExpand("fruits")}>
            {expanded.fruits ? "−" : "+"}
          </button>
        </div>
        <div className={`children ${expanded.fruits ? "show" : ""}`}>
          {initialData.fruits.map((fruit) => (
            <label key={fruit} className="checkbox child">
              <input
                type="checkbox"
                checked={checkedItems.fruits.includes(fruit)}
                onChange={(e) => handleItemChange("fruits", fruit, e)}
              />
              {fruit}
            </label>
          ))}
        </div>
      </div>

      {/* Vegetables */}
      <div className="category">
        <div className="category-row">
          <label className="checkbox">
            <input
              type="checkbox"
              checked={
                checkedItems.vegetables.length === initialData.vegetables.length
              }
              ref={(el) => {
                if (el) el.indeterminate = isIndeterminate("vegetables");
              }}
              onChange={(e) => handleCategoryChange("vegetables", e)}
            />
            Vegetables
          </label>
          <button className="toggle-btn" onClick={() => toggleExpand("vegetables")}>
            {expanded.vegetables ? "−" : "+"}
          </button>
        </div>
        <div className={`children ${expanded.vegetables ? "show" : ""}`}>
          {initialData.vegetables.map((veg) => (
            <label key={veg} className="checkbox child">
              <input
                type="checkbox"
                checked={checkedItems.vegetables.includes(veg)}
                onChange={(e) => handleItemChange("vegetables", veg, e)}
              />
              {veg}
            </label>
          ))}
        </div>
      </div>
    </div>
    </section>
  );
}
