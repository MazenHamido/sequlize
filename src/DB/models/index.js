export * from './users.model.js';
export * from './posts.model.js';
export * from './comments.model.js';




import { UserModel } from './users.model.js';
import { Posts } from './posts.model.js';
import { Comments } from './comments.model.js';

// User ↔ Posts
UserModel.hasMany(Posts, { foreignKey: 'P_userId' });
Posts.belongsTo(UserModel, { foreignKey: 'P_userId' });

// Post ↔ Comments
Posts.hasMany(Comments, { foreignKey: 'C_postId' });
Comments.belongsTo(Posts, { foreignKey: 'C_postId' });

// User ↔ Comments
UserModel.hasMany(Comments, { foreignKey: 'C_userId' });
Comments.belongsTo(UserModel, { foreignKey: 'C_userId' });

export {
  UserModel,
  Posts,
  Comments
};
