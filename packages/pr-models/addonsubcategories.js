"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class AddOnSubCategories extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  AddOnSubCategories.init(
    {
      AddOnSubCategoryID: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      AddOnCategoryID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      Title: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      
      Price: {
        type: DataTypes.DOUBLE(15, 2),
        allowNull: true,
      },
      FileUrl: {
        type: DataTypes.TEXT,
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
      IsActive: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      sequence_order: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
      },
    },
    {
      sequelize,
      modelName: "AddOnSubCategories",
      tableName: "AddOnSubCategories",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return AddOnSubCategories;
};
