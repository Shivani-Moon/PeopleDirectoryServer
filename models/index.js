import sequelize from '../config/db.js'
import User from './userModel.js'
import Person from './peopleModel.js'


// associations
User.hasMany(Person, { foreignKey: 'createdBy', as: 'people' })
Person.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' })


export { sequelize, User, Person }