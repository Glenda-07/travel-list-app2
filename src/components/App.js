import React, { useState } from "react";
import Logo from "./logo.js";
import Form from "./form.js";
import Item from "./Item.js";
import PackingList from "./PackingList.js";
import Stats from "./stats.js";


// Initial packing items
const initialItems = [
  { id: 1, description: "Shirt", quantity: 5, packed: false },
  { id: 2, description: "Pants", quantity: 2, packed: false },
  { id: 3, description: "Glasses", quantity: 2, packed: false },
  { id: 4, description: "Jacket", quantity: 6, packed: false },
  { id: 5, description: "Shoe", quantity: 1, packed: false },
];


function App() {
  const [items, setItems] = useState(initialItems);
  function handleAddItems(item) {
    setItems((prev) => [...prev, item])
  }
  function handleDeleteItems(id) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }
  function handleUpdateItem(id) {
    setItems((prev) => prev.map((item) => item.id === id ? { ...item, packed: !item.packed } : item))
  }

  function handleClearList() {
    setItems([]);
  }

  return (
    <div className="app">
      <Logo />
      <Form items={items} setItems={setItems} handleAddItems={handleAddItems} />
      <PackingList items={items} handleDeleteItems={handleDeleteItems} handleUpdateItem={handleUpdateItem} />
      <Stats items={items} handleClearList={handleClearList}/>
    </div>
  );
}

export default App;