"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class NewsArticleTags extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  NewsArticleTags.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      ArticleID: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: { model: "newsArticle", key: "ArticleID" },
      },
      TagID: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: { model: "tags", key: "id" },
      },
    },
    {
      sequelize,
      modelName: "NewsArticleTags",
      tableName: "NewsArticleTags",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return NewsArticleTags;
};
