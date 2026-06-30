"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ForecastPriceIndexes extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  ForecastPriceIndexes.init(
    {
      PriceIndexId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      ProductID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      LocationID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      Unit: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      NewPrice: {
        type: DataTypes.DOUBLE(15, 2),
        allowNull: true,
      },
      ProductGradeId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      Date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      IsValid: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      OrgID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      Remarks: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      CreatedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      CreatedDate: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal("GETDATE()"),
      },
      ModifiedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ModifiedDate: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal("GETDATE()"),
      },
    },
    {
      sequelize,
      modelName: "ForecastPriceIndexes",
      tableName: "ForecastPriceIndexes",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return ForecastPriceIndexes;
};
