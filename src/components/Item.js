
export default function Item({ id, quan, des, handleDeleteItems, handleUpdateItem, packed }) {
  return (
    <li style={{ gap: "20px" }}>
      <p style={{ margin: 0, textDecoration: packed ? "line-through" : "none" }}>{quan} {des}</p>
      <button type="button" className="butt" onClick={() => handleDeleteItems(id)}>delete</button>
      <input type="checkbox" checked={packed} onChange={() => handleUpdateItem(id)} />
    </li>
  )
}