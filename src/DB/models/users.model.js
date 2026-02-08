import { sequelize } from "../database.connection.js";
import { DataTypes } from "sequelize";

export const UserModel = sequelize.define(
  'User',
  {
    // Model attributes are defined here
   id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        field: 'U_id'
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
        field: 'U_name'
   }, email: {
      type: DataTypes.STRING,
      allowNull: false,
        unique: true,
        field: 'U_email'
        ,validate: {
            isEmail: {
                msg: 'Must be a valid email address'
            },
            notNull: {
                msg: 'Email is required'
            },
        }
   }, password: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'U_password'
   }
   , role: {
        type: DataTypes.ENUM('admin', 'user'),
        allowNull: false,
        field: 'U_role'
}
  }
,

  {
    // Other model options go here
    tableName: 'users',
    freezeTableName: true, // to prevent sequelize from pluralizing table name
    createdAt: "U_createdAt",
    updatedAt: "U_updatedAt",
     paranoid: true,
        deletedAt: 'P_deletedAt',
        validate:{
          checkPassword(){
            if(this.password.length < 6){
              throw new Error('Password must be at least 6 characters long');
            }
        }
  },
hooks:{
  beforeCreate (user)
    {
      if(user.name.length < 3){
        throw new Error('Name must be at least 3 characters long');
      } 
    }
}
});

