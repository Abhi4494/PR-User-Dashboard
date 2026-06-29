'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PcrAuthorMapping extends Model {
    static associate(models) {
      // associations configured in models/index.js
    }
  }
  PcrAuthorMapping.init({
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    PCReportID: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    author_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: sequelize.literal('SYSDATETIME()'),
    },
  }, {
    sequelize,
    modelName: 'PcrAuthorMapping',
    tableName: 'pcr_author_mapping',
    freezeTableName: true,
    timestamps: false,
  });
  return PcrAuthorMapping;
};
