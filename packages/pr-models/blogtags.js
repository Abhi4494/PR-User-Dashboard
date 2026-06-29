// models/BlogTags.js
'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class BlogTags extends Model {
    static associate(models) {}
  }
  BlogTags.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      BlogID: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: { model: 'blogs', key: 'BlogID' },
      },
      TagID: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: { model: 'tags', key: 'id' },
      },
    },
    {
      sequelize,
      modelName: 'BlogTags',
      tableName: 'BlogTags',
      freezeTableName: true,
      timestamps: false,
    }
  );
  return BlogTags;
};
