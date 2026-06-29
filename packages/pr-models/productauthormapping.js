'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ProductAuthorMapping extends Model {
    static associate(models) {
      // associations configured in models/index.js
    }
  }
  ProductAuthorMapping.init({
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    ProductID: {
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
    modelName: 'ProductAuthorMapping',
    tableName: 'product_author_mapping',
    freezeTableName: true,
    timestamps: false,
  });
  return ProductAuthorMapping;
};
