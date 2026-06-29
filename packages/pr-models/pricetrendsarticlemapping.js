"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class PriceTrendsArticleMapping extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  PriceTrendsArticleMapping.init(
    {
      PtaId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      ProductID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ArticleID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      InfoId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "PriceTrendsArticleMapping",
      tableName: "PriceTrendsArticleMapping",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return PriceTrendsArticleMapping;
};
