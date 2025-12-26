import "./App.css";
import { useEffect, useState } from "react";
import Content from "./Components/Content";
import Footer from "./Components/Footer";
import Top from "./Components/Top";
import AddList from "./Components/AddList";

function App() {
  const API_URL = "http://localhost:3500/items";

  const [list, setList] = useState([]);
  const [newItem, setNewItem] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw Error("Did not receive expected data");
        const data = await response.json();
        setList(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchItems();
  }, []);

  // READ
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw Error("Did not receive expected data");
        const data = await response.json();
        setList(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchItems();
  }, []);

  // CREATE
  const addItem = async (itemName) => {
    const newItemObj = {
      id: list.length ? list[list.length - 1].id + 1 : 1,
      name: itemName,
      checked: false,
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newItemObj),
      });

      const result = await response.json();
      setList([...list, result]);
    } catch (err) {
      setError(err.message);
    }
  };

  // UPDATE
  const handleCheck = async (id) => {
    const updatedList = list.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item));
    setList(updatedList);

    const myItem = updatedList.find((item) => item.id === id);

    await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ checked: myItem.checked }),
    });
  };

  // DELETE
  const handleDelete = async (id) => {
    const filteredList = list.filter((item) => item.id !== id);
    setList(filteredList);

    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
  };

  return (
    <div className="App">
      <Top title="Shopping List" />

      <AddList newItem={newItem} setNewItem={setNewItem} addItem={addItem} />

      <main>
        {isLoading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {!error && !isLoading && <Content list={list} handleCheck={handleCheck} handleDelete={handleDelete} />}
      </main>

      <Footer length={list.length} />
    </div>
  );
}

export default App;
