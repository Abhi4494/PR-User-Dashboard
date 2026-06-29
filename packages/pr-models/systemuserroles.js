'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SystemUserRoles extends Model {
    static associate(models) {
      // associations defined centrally in models/index.js
    }
  }
  SystemUserRoles.init(
    {
      SystemUserRoleID: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
      SystemUserID: { type: DataTypes.BIGINT, allowNull: false },
      RoleID: { type: DataTypes.BIGINT, allowNull: false },
      CreatedBy: { type: DataTypes.BIGINT, allowNull: true },
      CreatedDate: { type: DataTypes.DATE, allowNull: true },
    },
    {
      sequelize,
      modelName: 'SystemUserRoles',
      tableName: 'SystemUserRoles',
      freezeTableName: true,
      timestamps: false,
    }
  );
  return SystemUserRoles;
};
