import { useState, useEffect } from 'react'
import type { ChangeEvent } from 'react'
import "./App.css";
interface Pizza {
  id: number
  name: string
  price: number
  ingredients: string
}

interface FormData {
  name: string
  price: string
  ingredients: string
}

function App() {
  const [pizzas, setPizzas] = useState<Pizza[]>([])
  const [showModal, setShowModal] = useState<boolean>(false)
  const [formData, setFormData] = useState<FormData>({ name: '', price: '', ingredients: '' })
  const [editingPizzaId, setEditingPizzaId] = useState<number | null>(null)
  const [error, setError] = useState<string>('')

  const API_URL = 'http://localhost:3000/pizzas'
  const AUTH_TOKEN = 'admin123'

  // Fetch pizzas from the backend
  const fetchPizzas = async () => {
    try {
      const myHeaders = new Headers()
      myHeaders.append('authorization', AUTH_TOKEN)

      const response = await fetch(API_URL, {
        method: 'GET',
        headers: myHeaders,
      })

      if (!response.ok) throw new Error(`Error: ${response.status}`)

      const data: Pizza[] = await response.json()
      setPizzas(data)
    } catch (err) {
      console.error('Failed to fetch pizzas:', err)
    }
  }

  useEffect(() => {
    fetchPizzas()
  }, [])

  // Handle input changes
  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  // Handle Add or Update Pizza
  const handleAddOrUpdatePizza = async () => {
    const { name, price, ingredients } = formData

    if (!name || !price || !ingredients) {
      setError('All fields are required.')
      return
    }

    const myHeaders = new Headers()
    myHeaders.append('authorization', AUTH_TOKEN)
    myHeaders.append('Content-Type', 'application/json')

    const raw = JSON.stringify({ name, price: parseFloat(price), ingredients })

    const requestOptions: RequestInit = {
      method: editingPizzaId ? 'PUT' : 'POST',
      headers: myHeaders,
      body: raw,
      redirect: 'follow',
    }

    const url = editingPizzaId ? `${API_URL}/${editingPizzaId}` : API_URL

    try {
      const response = await fetch(url, requestOptions)

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)

      await fetchPizzas()
      handleCloseModal()
    } catch (err) {
      console.error('Error saving pizza:', err)
      setError('Failed to save pizza. Please try again.')
    }
  }

  // Handle Edit
  const handleEdit = (pizza: Pizza) => {
    setFormData({
      name: pizza.name,
      price: pizza.price.toString(),
      ingredients: pizza.ingredients,
    })
    setEditingPizzaId(pizza.id)
    setShowModal(true)
  }

  // Handle Delete
  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this pizza?')) return

    try {
      const myHeaders = new Headers()
      myHeaders.append('authorization', AUTH_TOKEN)

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: myHeaders,
      })

      if (!response.ok) throw new Error(`Delete failed: ${response.status}`)

      await fetchPizzas()
    } catch (err) {
      console.error('Delete failed:', err)
    }
  }

  // Close modal and reset form
  const handleCloseModal = () => {
    setShowModal(false)
    setFormData({ name: '', price: '', ingredients: '' })
    setEditingPizzaId(null)
    setError('')
  }

  const isFormValid = formData.name && formData.price && formData.ingredients

  return (
    <div className="app">
      <h1>🍕 Pizza Mania</h1>
      <button onClick={() => setShowModal(true)}>Add Pizza</button>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h2>{editingPizzaId ? 'Edit Pizza' : 'Add Pizza'}</h2>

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

            <button onClick={handleAddOrUpdatePizza} disabled={!isFormValid}>
              {editingPizzaId ? 'Update' : 'Add'}
            </button>

            <button onClick={handleCloseModal}>Cancel</button>
          </div>
        </div>
      )}

      <div className="pizza-list">
        {pizzas.map((pizza) => (
          <div className="pizza-card" key={pizza.id}>
            <h3>{pizza.name}</h3>
            <p>💰 {pizza.price}</p>
            <p>🧀 {pizza.ingredients}</p>
            <button onClick={() => handleEdit(pizza)}>Edit</button>
            <button onClick={() => handleDelete(pizza.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
