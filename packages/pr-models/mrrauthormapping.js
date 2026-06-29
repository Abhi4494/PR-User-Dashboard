'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class MrrAuthorMapping extends Model {
    static associate(models) {
      // associations configured in models/index.js
    }
  }
  MrrAuthorMapping.init({
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    MRRReportId: {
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
    modelName: 'MrrAuthorMapping',
    tableName: 'mrr_author_mapping',
    freezeTableName: true,
    timestamps: false,
  });
  return MrrAuthorMapping;
};
