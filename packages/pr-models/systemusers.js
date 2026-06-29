'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SystemUsers extends Model {
    static associate(models) {
      // associations defined centrally in models/index.js
    }
  }
  SystemUsers.init(
    {
      SystemUserID: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
      Name: { type: DataTypes.STRING, allowNull: true },
      Email: { type: DataTypes.STRING, allowNull: true },
      MobileNumber: { type: DataTypes.STRING, allowNull: true },
      Landline: { type: DataTypes.STRING, allowNull: true },
      Password: { type: DataTypes.TEXT, allowNull: true },
      Gender: { type: DataTypes.INTEGER, allowNull: true },
      Bio: { type: DataTypes.TEXT, allowNull: true },
      Image: { type: DataTypes.TEXT, allowNull: true },
      IsActive: { type: DataTypes.BOOLEAN, allowNull: true, defaultValue: true },
      IsValid: { type: DataTypes.BOOLEAN, allowNull: true, defaultValue: true },
      CreatedBy: { type: DataTypes.BIGINT, allowNull: true },
      CreatedDate: { type: DataTypes.DATE, allowNull: true },
      ModifiedBy: { type: DataTypes.BIGINT, allowNull: true },
      ModifiedDate: { type: DataTypes.DATE, allowNull: true },
    },
    {
      sequelize,
      modelName: 'SystemUsers',
      tableName: 'SystemUsers',
      freezeTableName: true,
      timestamps: false,
    }
  );
  return SystemUsers;
};
