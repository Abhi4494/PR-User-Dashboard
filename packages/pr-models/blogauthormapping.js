'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class BlogAuthorMapping extends Model {
    static associate(models) {
      // associations configured in models/index.js
    }
  }
  BlogAuthorMapping.init({
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    BlogID: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    author_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: sequelize.literal('SYSDATETIME()'),
    },
  }, {
    sequelize,
    modelName: 'BlogAuthorMapping',
    tableName: 'blog_author_mapping',
    freezeTableName: true,
    timestamps: false,
  });
  return BlogAuthorMapping;
};
