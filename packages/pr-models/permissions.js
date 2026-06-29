'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Permissions extends Model {
    static associate(models) {
      // associations defined centrally in models/index.js
    }
  }
  Permissions.init(
    {
      PermissionID: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
      ModuleID: { type: DataTypes.BIGINT, allowNull: false },
      PermissionKey: { type: DataTypes.STRING, allowNull: false },
      Action: { type: DataTypes.STRING, allowNull: false },
      Label: { type: DataTypes.STRING, allowNull: true },
      SortOrder: { type: DataTypes.INTEGER, allowNull: true, defaultValue: 0 },
      IsValid: { type: DataTypes.BOOLEAN, allowNull: true, defaultValue: true },
      CreatedBy: { type: DataTypes.BIGINT, allowNull: true },
      CreatedDate: { type: DataTypes.DATE, allowNull: true },
      ModifiedBy: { type: DataTypes.BIGINT, allowNull: true },
      ModifiedDate: { type: DataTypes.DATE, allowNull: true },
    },
    {
      sequelize,
      modelName: 'Permissions',
      tableName: 'Permissions',
      freezeTableName: true,
      timestamps: false,
    }
  );
  return Permissions;
};
