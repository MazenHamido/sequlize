import { config } from 'dotenv';
import {resolve} from 'path';

const NODE_ENV = process.env.NODE_ENV 

const envPath=
{
    development: '.env.development',
    production: '.env.production',
}


config({ path: resolve(`./config/${envPath[NODE_ENV]}`) });

 export { NODE_ENV };

 export const  port=process.env.PORT;
 export const  db_host=process.env.DB_HOST;
 export const  db_name=process.env.DB_NAME;
 export const  db_user=process.env.DB_USER;
 export const  db_password=process.env.DB_PASSWORD;
 export const  db_port=parseInt(process.env.DB_PORT);