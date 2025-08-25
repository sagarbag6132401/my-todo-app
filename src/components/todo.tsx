import { useRef, useState, type ChangeEvent } from "react"
import "../app.css"

function App() {
  const [currentValue, setCurrentValue] = useState("");
  const [editedIndex, setEditedIndex] = useState<number | null>(null);
  const [items, setItems] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleOnChange = (event: ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value;
    setCurrentValue(inputValue);
  }

  const handleAddItem = (event: React.FormEvent) => {
    event.preventDefault();
    if (currentValue.trim() === "") return;
    if (editedIndex !== null) {
      const newItems = [...items];
      newItems[editedIndex] = currentValue;
      setItems(newItems);
      setEditedIndex(null);
      setCurrentValue("");
      return;
    }
    setItems([...items, currentValue]);
    setCurrentValue("");
  };

  const handleDeleteItem = (index: number) => {
    return () => {
      const newItems = items.filter((_, i) => i !== index);
      setItems(newItems);
    }
  }

  const handleEditItem = (index: number) => {
    return () => {
      const editValue = items[index];
      setCurrentValue(editValue);
      inputRef.current?.focus();
      setEditedIndex(index);
    }
  }

  return (
    <div className={`app ${editedIndex !== null ? "is-editing" : ""}`}>
      <h1 className="title">My Todo App</h1>
      <form className="controls" onSubmit={handleAddItem}>
        <input
          className="input"
          type="text"
          ref={inputRef}
          value={currentValue}
          placeholder={editedIndex !== null ? "Edit item..." : "Type something..."}
          onChange={handleOnChange}
        />
        <button className="btn btn-primary" type="submit">
          {editedIndex !== null ? "Save" : "Add Item"}
        </button>
      </form>
      <ul className="list">
        {items.map((item, index) => (
          <li className="item" key={index}>
            <span className="item-text">{item}</span>
            <div className="actions">
              <button className="btn btn-ghost" onClick={handleEditItem(index)}>Edit</button>
              <button className="btn btn-danger" onClick={handleDeleteItem(index)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
