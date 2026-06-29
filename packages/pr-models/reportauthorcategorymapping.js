'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ReportAuthorCategoryMapping extends Model {
    static associate(models) {
      // associations configured in models/index.js
    }
  }
  ReportAuthorCategoryMapping.init({
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    author_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    CategoryId: {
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
    modelName: 'ReportAuthorCategoryMapping',
    tableName: 'report_author_category_mapping',
    freezeTableName: true,
    timestamps: false,
  });
  return ReportAuthorCategoryMapping;
};
