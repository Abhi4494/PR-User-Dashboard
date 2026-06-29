"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Units extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Units.init(
    {
      UnitId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      ParentUnitId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      Name: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      ConversionValue: {
        type: DataTypes.DOUBLE(15, 2),
        allowNull: true,
        defaultValue: null,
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
      modelName: "Units",
      tableName: "Units",
      freezeTableName: true,
      timestamps:false
 
    }
  );
  return Units;
};
