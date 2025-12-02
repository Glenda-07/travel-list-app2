

export default
function Stats({ items,handleClearList }) {
  const NumofItems = items.length;
  const packedItems = items.filter(item => item.packed).length;
  const percentage = NumofItems > 0 ? Math.round((packedItems / NumofItems) * 100) : 0;
  const status = percentage === 100 ? "You got everything!" : "You still have some packing to do!";

  return (
    <footer className="stats">
      <em>You have {NumofItems} items in the list. You already packed {packedItems} ({percentage}%).{status}</em>
      <button onClick={handleClearList}>Clear Items</button>
    </footer>
  );
}