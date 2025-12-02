import React, { useState } from "react";
export default
function Form({ handleAddItems }) {

  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault()
    const newItem =
    {
      id: Date.now(),
      description: description,
      quantity: quantity,
      packed: false
    }

    handleAddItems(newItem);
    setDescription("");
    setQuantity(1);

  }

  return (

    <form className="add-form" onSubmit={handleSubmit}>
      <>
        <h3>What do you need to pack?</h3>

        <select name="select" id="select" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
        </select>

        <div className="input">
          <input type="text" placeholder="item..." value={description}
            onChange={(e) => setDescription(e.target.value)} />
        </div>


        <button name="button">ADD</button>
      </>

    </form>
  );
}