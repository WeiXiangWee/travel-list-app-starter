import { useState } from "react";

export default function Form({ handleAddItem }) {
  function handleSubmit(event) {
    event.preventDefault(); //used to prevent the reloading of the entire page
    if (!description) return;

    const newItem = {
      id: Date.now(),
      description,
      quantity,
      packed: false,
    };

    handleAddItem(newItem);

    setDescription("");
    setQuantity(1);
  }

  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need to pack?</h3>
      <select
        className="select"
        value={quantity}
        onChange={(event) => setQuantity(Number(event.target.value))}
      >
        <option value={1}>1</option>
        <option value={2}>2</option>
        <option value={3}>3</option>
      </select>
      <input
        type="text"
        placeholder="item..."
        className="input"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <button className="button">ADD</button>
    </form>
  );
}
