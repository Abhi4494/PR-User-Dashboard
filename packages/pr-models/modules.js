'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Modules extends Model {
    static associate(models) {
      // associations defined centrally in models/index.js
    }
  }
  Modules.init(
    {
      ModuleID: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
      Slug: { type: DataTypes.STRING, allowNull: false },
      Label: { type: DataTypes.STRING, allowNull: false },
      GroupName: { type: DataTypes.STRING, allowNull: true },
      RoutePrefix: { type: DataTypes.STRING, allowNull: true },
      Icon: { type: DataTypes.STRING, allowNull: true },
      SortOrder: { type: DataTypes.INTEGER, allowNull: true, defaultValue: 0 },
      IsValid: { type: DataTypes.BOOLEAN, allowNull: true, defaultValue: true },
      CreatedBy: { type: DataTypes.BIGINT, allowNull: true },
      CreatedDate: { type: DataTypes.DATE, allowNull: true },
      ModifiedBy: { type: DataTypes.BIGINT, allowNull: true },
      ModifiedDate: { type: DataTypes.DATE, allowNull: true },
    },
    {
      sequelize,
      modelName: 'Modules',
      tableName: 'Modules',
      freezeTableName: true,
      timestamps: false,
    }
  );
  return Modules;
};
