'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Roles extends Model {
    static associate(models) {
      // associations defined centrally in models/index.js
    }
  }
  Roles.init(
    {
      RoleID: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
      RoleName: { type: DataTypes.STRING, allowNull: false },
      Slug: { type: DataTypes.STRING, allowNull: false },
      Description: { type: DataTypes.STRING, allowNull: true },
      IsSuperAdmin: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
      IsValid: { type: DataTypes.BOOLEAN, allowNull: true, defaultValue: true },
      CreatedBy: { type: DataTypes.BIGINT, allowNull: true },
      CreatedDate: { type: DataTypes.DATE, allowNull: true },
      ModifiedBy: { type: DataTypes.BIGINT, allowNull: true },
      ModifiedDate: { type: DataTypes.DATE, allowNull: true },
    },
    {
      sequelize,
      modelName: 'Roles',
      tableName: 'Roles',
      freezeTableName: true,
      timestamps: false,
    }
  );
  return Roles;
};
