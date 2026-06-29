'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ProductLanguageVersion extends Model {
    static associate(models) {
      // associations configured in models/index.js
    }
  }
  ProductLanguageVersion.init({
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    ProductID: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    language_code: {
      type: DataTypes.STRING(8),
      allowNull: false,
    },
    Name: { type: DataTypes.TEXT, allowNull: true },
    HeadingForProductionCost: { type: DataTypes.TEXT, allowNull: true },
    PCReportDescription: { type: DataTypes.TEXT, allowNull: true },
    TableData: { type: DataTypes.TEXT, allowNull: true },
    KeyQuestion: { type: DataTypes.TEXT, allowNull: true },
    Heading: { type: DataTypes.TEXT, allowNull: true },
    AnalyticsDescription: { type: DataTypes.TEXT, allowNull: true },
    OtherDescription: { type: DataTypes.TEXT, allowNull: true },
    IsActive: { type: DataTypes.TINYINT, allowNull: false, defaultValue: 0 },
    // Type-scoped activation: PCR page and Price Trend page publish independently.
    IsActivePCR: { type: DataTypes.TINYINT, allowNull: false, defaultValue: 0 },
    IsActivePT:  { type: DataTypes.TINYINT, allowNull: false, defaultValue: 0 },
    IsValid:  { type: DataTypes.TINYINT, allowNull: false, defaultValue: 1 },
    Remarks:  { type: DataTypes.TEXT, allowNull: true },
    CreatedBy:   { type: DataTypes.BIGINT, allowNull: true },
    CreatedDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: sequelize.literal('SYSUTCDATETIME()'),
    },
    ModifiedBy:   { type: DataTypes.BIGINT, allowNull: true },
    ModifiedDate: { type: DataTypes.DATE, allowNull: true },
  }, {
    sequelize,
    modelName: 'ProductLanguageVersion',
    tableName: 'product_language_versions',
    freezeTableName: true,
    timestamps: false,
  });
  return ProductLanguageVersion;
};
