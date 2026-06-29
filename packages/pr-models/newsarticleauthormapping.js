'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class NewsArticleAuthorMapping extends Model {
    static associate(models) {
      // associations configured in models/index.js
    }
  }
  NewsArticleAuthorMapping.init({
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    ArticleID: {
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
    modelName: 'NewsArticleAuthorMapping',
    tableName: 'news_article_author_mapping',
    freezeTableName: true,
    timestamps: false,
  });
  return NewsArticleAuthorMapping;
};
