"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ProductPcrReportMappings extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  ProductPcrReportMappings.init(
    {
      PrmId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
     
      ReportId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ProductId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "ProductPcrReportMappings",
      tableName: "productreportmappings",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return ProductPcrReportMappings;
};
