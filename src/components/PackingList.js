import Item from "./Item.js";
export default


function PackingList({ items, handleDeleteItems, handleUpdateItem }) {
  return (
    <div className="list">
      <ul>
        {items.map((item) => (
          <Item key={item.id} id={item.id} des={item.description} quan={item.quantity} packed={item.packed} handleDeleteItems={handleDeleteItems} handleUpdateItem={handleUpdateItem} />
        ))}
      </ul>
    </div>
  );
}