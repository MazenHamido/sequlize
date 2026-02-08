import express from 'express';
import {port} from '../config/config.service.js'
import {connectDB} from './DB/database.connection.js'
import {usersRouter,postsRouter,commentsRouter} from './modules/index.js';
import './DB/models/index.js';

const PORT= port

const bootstrap=async ()=>
    {

  const app=express();


app.use(express.json());
await connectDB();

app.get('/',(req,res)=>
{
    res.send('Hello World!');
});

app.use('/users',usersRouter);
app.use('/posts',postsRouter);
app.use('/comments',commentsRouter);

app.use('{/*dummy}', (req, res) => {
 return  res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
  const status=err?.cause?.status||500;
  return res.status(status).json({ message:err.message || 'something went wrong',stack:err.stack });
});



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})

 
}
export default bootstrap;