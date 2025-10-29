import express from 'express'
import upload from '../middleware/upload.js'
import { 
  createPerson, 
  getPeople, 
  getPerson, 
  updatePerson, 
  deletePerson 
} from '../controllers/peopleController.js'

const router = express.Router()

router.post('/', upload.single('avatar'), createPerson)
router.get('/', getPeople)
router.get('/:id', getPerson)
router.put('/:id', upload.single('avatar'), updatePerson)
router.delete('/:id', deletePerson)

export default router
