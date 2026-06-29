'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class LogInUserDetails extends Model {
    static associate(models) {
      // define association here
    }
  }
  LogInUserDetails.init(
    {
      LogInUserDetailId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      UserId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      LogInDateTime: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      LogOutDateTime: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      LogInUserIP: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      PageUrl: {
        type: DataTypes.STRING,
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
      IsValid: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "LogInUserDetails",
      tableName: "LogInUserDetails",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return LogInUserDetails;
};
