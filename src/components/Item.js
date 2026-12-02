export default function Item({ item, onDeleteItemProp, onUpdateItemProp }) {
  return (
    <span style={item.packed ? { textDecoration: "line-through" } : {}}>
      <li>
        <input
          type="checkbox"
          value={item.packed}
          onChange={() => onUpdateItemProp(item.id)}
        ></input>
        {item.description} ({item.quantity})
        <button onClick={() => onDeleteItemProp(item.id)}>❌</button>
      </li>
    </span>
  );
}
