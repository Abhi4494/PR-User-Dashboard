"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ProductFaq extends Model {
    static associate(models) {
      // define association here
    }
  }
  ProductFaq.init(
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
      // 1 = Price Trend product FAQ, 2 = PCR product FAQ
      type: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 1,
      },
      faq_heading: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      faq_content: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      IsActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal("GETDATE()"),
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal("GETDATE()"),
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
        defaultValue: false,
      },
      language_code: {
        type: DataTypes.STRING(8),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "ProductFaq",
      tableName: "product_faq",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return ProductFaq;
};
