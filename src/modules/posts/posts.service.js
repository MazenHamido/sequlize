import { isFound } from '../users/users.service.js';
import {Posts,UserModel,Comments} from '../../DB/models/index.js';
import { sequelize } from '../../DB/database.connection.js';
export const createPost = async (data) => {

    const {title, content,P_userId} = data;

    if (!title && !content) {
        throw new Error("Title and content are required");
    }

if (!(await isFound(P_userId))) {
  throw new Error("User not found");
}

    const post = await Posts.create({title, content,P_userId});
    return post;
}


export const deletePost = async (postId) => {
  const post = await Posts.findByPk(postId);
  if (!post) {
    throw new Error('Post not found');
  }

  await post.destroy(); 

  return { message: 'Post deleted successfully' };
};

export const getAllPostsDetails = async () => {
  const posts = await Posts.findAll({
    attributes: ['id', 'title'], // Post: id, title
    include: [
      {
        model: UserModel,
        attributes: ['id', 'name'], // User: id, name
      },
      {
        model: Comments,
        attributes: ['id', 'content'], // Comments: id, content
      }
    ]
  });

  return posts;
};

export const getPostsWithCommentCount = async () => {
  const posts = await Posts.findAll({
    attributes: [
      'id',
      'title',
      // COUNT(comments.id) AS commentCount
      [
        sequelize.fn('COUNT', sequelize.col('Comments.C_id')),
        'commentCount'
      ]
    ],
    include: [
      {
        model: Comments,
        attributes: [], 
      }
    ],
    group: ['Posts.P_id'], // GROUP BY post id
  });

  return posts;
};