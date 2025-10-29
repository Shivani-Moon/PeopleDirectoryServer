import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
//import Person from '../models/Person.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// ✅ CREATE a new person
export const createPerson = async (req, res) => {
  try {
    const { name, position, email, phone } = req.body
    const avatar = req.file ? req.file.filename : null

    const person = await Person.create({ name, position, email, phone, avatar })
    res.status(201).json(person)
  } catch (err) {
    console.error('Error creating person:', err)
    res.status(500).json({ message: 'Failed to create person', error: err.message })
  }
}

// ✅ READ all people
export const getPeople = async (req, res) => {
  try {
    const people = await Person.findAll()
    res.json(people)
  } catch (err) {
    console.error('Error fetching people:', err)
    res.status(500).json({ message: 'Failed to fetch people', error: err.message })
  }
}

// ✅ READ single person by ID
export const getPerson = async (req, res) => {
  try {
    const person = await Person.findByPk(req.params.id)
    if (!person) return res.status(404).json({ message: 'Person not found' })
    res.json(person)
  } catch (err) {
    console.error('Error fetching person:', err)
    res.status(500).json({ message: 'Failed to fetch person', error: err.message })
  }
}

// ✅ UPDATE person
export const updatePerson = async (req, res) => {
  try {
    const { id } = req.params
    const { name, position, email, phone } = req.body
    const avatar = req.file ? req.file.filename : null

    const person = await Person.findByPk(id)
    if (!person) return res.status(404).json({ message: 'Person not found' })

    // Delete old avatar if new one uploaded
    if (avatar && person.avatar) {
      const oldPath = path.join(__dirname, '../uploads', person.avatar)
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath)
    }

    await person.update({ name, position, email, phone, avatar })
    res.json(person)
  } catch (err) {
    console.error('Error updating person:', err)
    res.status(500).json({ message: 'Failed to update person', error: err.message })
  }
}

// ✅ DELETE person
export const deletePerson = async (req, res) => {
  try {
    const { id } = req.params
    const person = await Person.findByPk(id)
    if (!person) return res.status(404).json({ message: 'Person not found' })

    // Delete avatar image if exists
    if (person.avatar) {
      const avatarPath = path.join(__dirname, '../uploads', person.avatar)
      if (fs.existsSync(avatarPath)) fs.unlinkSync(avatarPath)
    }

    await person.destroy()
    res.json({ message: 'Person deleted successfully' })
  } catch (err) {
    console.error('Error deleting person:', err)
    res.status(500).json({ message: 'Failed to delete person', error: err.message })
  }
}
