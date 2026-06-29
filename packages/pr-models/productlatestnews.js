"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ProductLatestNews extends Model {
    static associate(models) {
      // define association here
    }
  }
  ProductLatestNews.init(
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      product_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      // 1 = Price-Trend product news (today). 2/3 reserved for PCR / MRR.
      type: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 1,
      },
      heading: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      publish_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      source: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      IsActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal("GETUTCDATE()"),
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal("GETUTCDATE()"),
      },
      CreatedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ModifiedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      is_delete: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 0,
      },
    },
    {
      sequelize,
      modelName: "ProductLatestNews",
      tableName: "product_latest_news",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return ProductLatestNews;
};
