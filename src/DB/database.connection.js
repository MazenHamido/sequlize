import mysql2 from 'mysql2/promise';
import {db_host,db_user,db_password,db_name,db_port} from '../../config/config.service.js';
import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize(db_name, db_user, db_password, {
  host: db_host,
  port:db_port,
  dialect: 'mysql',
});

export const connectDB = async () => 
  
  {
    try {
      await sequelize.authenticate();
     await sequelize.sync({alter:true,force:false});

      console.log('Connection has been established successfully.');
    } catch (error) {
      console.error('Unable to connect to the database:', error);
    }
  }
  
  // export const db= async()=>
  //     {
  //   return await mysql2.createConnection({
  //    host:db_host,
  //     user:db_user,
  //     password:db_password,
  //     database:db_name,
  //     port:db_port
  //   }).catch((err)=>{
  //   throw new Error(`Database connection error: ${err.message}`);
  //   });
  
  //     }