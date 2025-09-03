import { useState } from 'react';
import './App.css';

function App() {
  const [pizzas, setPizzas] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', price: '', ingredients: '' });
  const [editingIndex, setEditingIndex] = useState(null);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(''); // Clear error when user starts typing
  };

  const handleAddPizza = () => {
    const { name, price, ingredients } = formData;

    if (!name || !price || !ingredients) {
      setError('All fields are required.');
      return;
    }

    if (editingIndex !== null) {
      const updatedPizzas = [...pizzas];
      updatedPizzas[editingIndex] = formData;
      setPizzas(updatedPizzas);
      setEditingIndex(null);
    } else {
      setPizzas([...pizzas, formData]);
    }

    setFormData({ name: '', price: '', ingredients: '' });
    setShowModal(false);
    setError('');
  };

  const handleEdit = (index) => {
    setFormData(pizzas[index]);
    setEditingIndex(index);
    setShowModal(true);
  };

  const handleDelete = (index) => {
    const updated = pizzas.filter((_, i) => i !== index);
    setPizzas(updated);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setFormData({ name: '', price: '', ingredients: '' });
    setEditingIndex(null);
    setError('');
  };

  const isFormValid = formData.name && formData.price && formData.ingredients;

  return (
    <div className="app">
      <h1>🍕Pizza Mania</h1>
      <button onClick={() => setShowModal(true)}>Add Pizza</button>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h2>{editingIndex !== null ? 'Edit Pizza' : 'Add Pizza'}</h2>

            {/* Show error message */}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            <input
              name="name"
              placeholder="Pizza Name"
              value={formData.name}
              onChange={handleInputChange}
            />
            <input
              name="price"
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={handleInputChange}
            />
            <textarea
              name="ingredients"
              placeholder="Ingredients"
              value={formData.ingredients}
              onChange={handleInputChange}
            ></textarea>

            <button
              onClick={handleAddPizza}
              disabled={!isFormValid}
            >
              {editingIndex !== null ? 'Update' : 'Add'}
            </button>

            <button onClick={handleCloseModal}>Cancel</button>
          </div>
        </div>
      )}

      <div className="pizza-list">
        {pizzas.map((pizza, index) => (
          <div className="pizza-card" key={index}>
            <h3>{pizza.name}</h3>
            <p>💰 {pizza.price}</p>
            <p>🧀 {pizza.ingredients}</p>
            <button onClick={() => handleEdit(index)}>Edit</button>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
