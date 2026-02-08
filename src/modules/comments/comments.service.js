import { Comments } from "../../DB/models/comments.model.js";
import { Op } from "sequelize" ;


export const createBulkComments = async (comments) => {
console.log('Creating bulk comments:', comments);
  const {comments: commentsData} = comments;
  if (!Array.isArray(commentsData) || commentsData.length === 0) {
    throw new Error('Comments array is required');
  }

  const result = await Comments.bulkCreate(commentsData, { validate: true });

  return result;
};

export const updateContent = async (id, userId, content) => {
    const comment = await Comments.findOne({ where: { C_userId: userId, C_id: id } });
    if (!comment) {
        throw new Error('Comment not found or user not authorized');
    }
    comment.content = content;
    await comment.save();
    return comment;
}

export const findOrCreateComment = async (inputs) => {
  const {C_postId,C_userId,C_content} = inputs;
  console.log('Finding or creating comment with inputs:',{C_postId,C_userId,C_content});
  if (!C_postId || !C_userId || !C_content) {
    throw new Error("postId, userId, and content are required");
  }

  const [comment, created] = await Comments.findOrCreate({
    where: {
      C_postId,
      C_userId,
      C_content
    },
    defaults: {
      C_postId,
      C_userId,
      content: C_content
    }
  });

  return {
    message: created ? "Comment created successfully" : "Comment already exists",
    result: comment
  };
};

export const searchComments = async (searchTerm) => {
    if (!searchTerm) {
        throw new Error('Search term is required', { cause: { status: 400, message: 'Search term is required' } });
    }
    const result = await Comments.findAndCountAll({
        where: {
            C_content: {
                [Op.like]: `%${searchTerm}%`
            }
        }
    });
    return {count:result.count, rows: result.rows};
};

export const getRecentComments = async (postId) => {
  
    const comments = await Comments.findAll({
      where: { C_postId: postId },
      order: [['createdAt', 'DESC']],
      limit: 5
    });
    return comments;
  } 
   
export const findCommentById = async (id) => {
  const comment = await Comments.findByPk(id, {
    include: [
      {
        model: Users,
        attributes: ["U_id", "U_name", "U_email"]
      },
      {
        model: Posts,
        attributes: ["P_id", "P_title"]
      }
    ]
  });

  if (!comment) {
    throw new Error("Comment not found");
  }

  return comment;
};