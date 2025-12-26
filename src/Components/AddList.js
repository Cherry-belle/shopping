const AddList = ({ newItem, setNewItem, addItem }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newItem) return;
    addItem(newItem);
    setNewItem("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Add item" value={newItem} onChange={(e) => setNewItem(e.target.value)} />
      <button type="submit">Add</button>
    </form>
  );
};

export default AddList;
