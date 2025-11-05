import axios from 'axios'

const API_URL = '/api/items'

const api = {
  async getItems() {
    const response = await axios.get(API_URL)
    return response.data
  },

  async getItem(id) {
    const response = await axios.get(`${API_URL}/${id}`)
    return response.data
  },

  async createItem(item) {
    const response = await axios.post(API_URL, item)
    return response.data
  },

  async updateItem(id, item) {
    const response = await axios.put(`${API_URL}/${id}`, item)
    return response.data
  },

  async deleteItem(id) {
    const response = await axios.delete(`${API_URL}/${id}`)
    return response.data
  }
}

export default api
