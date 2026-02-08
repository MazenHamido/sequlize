import {DataTypes, Model } from 'sequelize';
import {sequelize} from '../database.connection.js';
import { UserModel } from './users.model.js';
import { Posts } from './posts.model.js';

export class Comments extends Model {}

Comments.init(
  {
    // Model attributes are defined here
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,  
        primaryKey: true,
        field:'C_id'
    },
content:{
        type: DataTypes.TEXT,
            allowNull: false,
field:'C_content'

}
   

  },
  {
    // Other model options go here
    sequelize, // We need to pass the connection instance
    tableName: 'comments', // We need to choose the model name
    freezeTableName: true, // to prevent sequelize from pluralizing table name
    createdAt: "C_createdAt",
    updatedAt: "C_updatedAt",
        paranoid: true, // to enable soft deletes
    deletedAt: "C_deletedAt",
  },
);

