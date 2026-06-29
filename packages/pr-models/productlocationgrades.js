"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ProductLocationGrades extends Model {
    static associate(models) {}
  }
  ProductLocationGrades.init(
    {
      GradeId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      ProductLocationMappingId: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      GradeName: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      IsValid: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 1,
      },
    },
    {
      sequelize,
      modelName: "ProductLocationGrades",
      tableName: "ProductLocationGrades",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return ProductLocationGrades;
};
