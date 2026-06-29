"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class PriceTrendsOtherInfo extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  PriceTrendsOtherInfo.init(
    {
      InfoId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      PriceTrendsProductId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      Facts: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      Directs: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      Weather: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      TopPlayers: {
        type: DataTypes.TEXT('long'),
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
      modelName: "PriceTrendsOtherInfo",
      tableName:"pricetrendsotherinfo",
      freezeTableName:true,
      timestamps:false
    }
  );
  return PriceTrendsOtherInfo;
};
