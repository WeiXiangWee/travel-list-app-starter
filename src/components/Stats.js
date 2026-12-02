export default function Stats({ items }) {
  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const percentage = ((numPacked / numItems) * 100).toFixed(2);
  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? `You've Got Everything!!`
          : `You have ${numItems} items in the list. You already packed Y (
        ${percentage}%).`}
      </em>
    </footer>
  );
}
