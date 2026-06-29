'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class StaticSEO extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  StaticSEO.init(
    {
      StaticSeoId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      PageId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      MetaTitle: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      MetaKeywords: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      MetaDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      MetaTags: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      CanonicalUrl: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      BreadCrumb: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      IsFollow: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      IsIndex: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      page_name: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      page_slug: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      is_delete: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: false,
      },
      deleted_at: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "StaticSEO",
      tableName: "StaticSEO",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return StaticSEO;
};