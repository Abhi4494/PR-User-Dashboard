"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ProductionCostReportSubscription extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  ProductionCostReportSubscription.init(
    {
      PCRSubscriptionId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
     
      Name: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Price: {
        type: DataTypes.DOUBLE(15, 2),
        allowNull: true,
      },
      Pages: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      Images: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      Tables: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      FormatOfReport: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      IsTechnicalSupportInclude: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      ShareOption: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      IsActive: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      IsValid: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      OrgID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      Remarks: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      CreatedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      CreatedDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      ModifiedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ModifiedDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "ProductionCostReportSubscription",
      tableName: "pcrsubscriptions",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return ProductionCostReportSubscription;
};
