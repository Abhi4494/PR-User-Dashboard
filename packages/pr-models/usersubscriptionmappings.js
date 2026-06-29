'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class UserSubscriptionMappings extends Model {
    static associate(models) {
      // define association here
    }
  }
  UserSubscriptionMappings.init(
    {
      UserSubscriptionId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      ProductId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      LocationId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      StartDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      EndDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      RegistrationId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      SubscriptionId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ProductGradeId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "UserSubscriptionMappings",
      tableName: "UserSubscriptionMappings",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return UserSubscriptionMappings;
};
