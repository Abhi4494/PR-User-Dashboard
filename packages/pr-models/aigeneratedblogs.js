'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class AiGeneratedBlogs extends Model {
    static associate(models) {}
  }
  AiGeneratedBlogs.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      keyword: { type: DataTypes.TEXT, allowNull: true },
      title: { type: DataTypes.TEXT, allowNull: true },
      slug: { type: DataTypes.TEXT, allowNull: true },
      meta_title: { type: DataTypes.TEXT, allowNull: true },
      meta_description: { type: DataTypes.TEXT, allowNull: true },
      excerpt: { type: DataTypes.TEXT, allowNull: true },
      blog_outline: { type: DataTypes.TEXT, allowNull: true },
      content_html: { type: DataTypes.TEXT, allowNull: true },
      faq: { type: DataTypes.TEXT, allowNull: true },
      schema_markup: { type: DataTypes.TEXT, allowNull: true },
      internal_link_suggestions: { type: DataTypes.TEXT, allowNull: true },
      status: { type: DataTypes.STRING(20), defaultValue: 'draft' },
      created_by: { type: DataTypes.BIGINT, allowNull: true },
      created_at: { type: DataTypes.DATE, allowNull: true },
    },
    {
      sequelize,
      modelName: 'AiGeneratedBlogs',
      tableName: 'ai_generated_blogs',
      freezeTableName: true,
      timestamps: false,
    }
  );
  return AiGeneratedBlogs;
};
