import { Router } from "express";
import { createBulkComments,findCommentById,updateContent ,findOrCreateComment,searchComments,getRecentComments} from './comments.service.js';


const router = Router();

router.post("/", async (req, res) => {
    const result = await createBulkComments(req.body)
    return res.status(201).json({message:"comments created successfully",result})
});

router.patch('/:id', async (req, res) => {

    const { id } = req.params;
    const {U_id, content } = req.body;
    const result = await updateContent(id, U_id, content)
return res.status(200).json({message:"comment updated successfully",result})
})

router.post("/find-or-create", async (req, res) => {
    const result = await findOrCreateComment(req.body);
    return res.status(200).json(result);
});

router.get('/', async (req, res) => {
    const { count, rows } = await searchComments(req.query.search);

    return res.status(200).json({message:"comments retrieved successfully",count,rows});
})

router.get('/newest/:postId', async (req, res) => {
    const comments = await getRecentComments(req.params.postId);
    return res.status(200).json({message:"most recent comments retrieved successfully",comments})
})

router.get('/details/:id', async (req, res) => {
   
    const comment= await findCommentById(req.params.id);
    return res.status(200).json({message:"comment details retrieved successfully",comment})
});
export default router