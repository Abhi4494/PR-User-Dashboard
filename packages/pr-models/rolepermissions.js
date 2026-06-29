'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class RolePermissions extends Model {
    static associate(models) {
      // associations defined centrally in models/index.js
    }
  }
  RolePermissions.init(
    {
      RolePermissionID: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
      RoleID: { type: DataTypes.BIGINT, allowNull: false },
      PermissionID: { type: DataTypes.BIGINT, allowNull: false },
      CreatedBy: { type: DataTypes.BIGINT, allowNull: true },
      CreatedDate: { type: DataTypes.DATE, allowNull: true },
    },
    {
      sequelize,
      modelName: 'RolePermissions',
      tableName: 'RolePermissions',
      freezeTableName: true,
      timestamps: false,
    }
  );
  return RolePermissions;
};
