import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'


import sequelize from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import peopleRoutes from './routes/peopleRoutes.js'


dotenv.config()


const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)


const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))


// serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))


app.use('/api/auth', authRoutes)
app.use('/api/people', peopleRoutes)


const PORT = process.env.PORT || 5000


sequelize
.sync()
.then(() => {
console.log('✅ Database synced')
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
})
.catch(err => console.error('DB Sync error:', err))