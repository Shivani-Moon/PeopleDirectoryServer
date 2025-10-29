import { DataTypes } from 'sequelize'
import sequelize from '../config/db.js'


const Person = sequelize.define('Person', {
id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
firstName: { type: DataTypes.STRING, allowNull: false },
lastName: { type: DataTypes.STRING, allowNull: false },
phone: { type: DataTypes.STRING },
email: { type: DataTypes.STRING },
dateOfBirth: { type: DataTypes.DATEONLY },
bloodGroup: { type: DataTypes.ENUM('A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-') },
address: { type: DataTypes.TEXT },
notes: { type: DataTypes.TEXT },
avatarPath: { type: DataTypes.STRING }
})


export default Person