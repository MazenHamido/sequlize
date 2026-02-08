import {DataTypes, Model } from 'sequelize';
import {sequelize} from '../database.connection.js';
import { UserModel } from './users.model.js';
import { Comments } from './comments.model.js';

export class Posts extends Model {


}

Posts.init(
  {
    // Model attributes are defined here
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,  
        primaryKey: true,
        field:'P_id'
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
field:'P_title'
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
field:'P_content'
    },
  

  },
  {
    // Other model options go here
    sequelize, // We need to pass the connection instance
    tableName: 'posts', // We need to choose the model name
    freezeTableName: true, // to prevent sequelize from pluralizing table name
    createdAt: "P_createdAt",
    updatedAt: "P_updatedAt",
    paranoid: true, // to enable soft deletes
    deletedAt: "P_deletedAt",
  },
);



