const Content = ({ list, handleCheck, handleDelete }) => {
  return (
    <ul>
      {list.map((item) => (
        <li key={item.id}>
          <input type="checkbox" checked={item.checked} onChange={() => handleCheck(item.id)} />
          <label>{item.name}</label>
          <button onClick={() => handleDelete(item.id)}>❌</button>
        </li>
      ))}
    </ul>
  );
};

export default Content;
