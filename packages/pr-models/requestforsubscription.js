'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class RequestForSubscription extends Model {
    static associate(models) {
      // define association here
    }
  }
  RequestForSubscription.init(
    {
      RequestForSubscriptionID: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      UserId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      SubscriptionId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      Message: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      status: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      IsActive: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      IsValid: {
        type: DataTypes.BOOLEAN,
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
      modelName: "RequestForSubscription",
      tableName: "RequestForSubscription",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return RequestForSubscription;
};
