'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PressRelease extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  PressRelease.init(
    {
      PRId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
     
      Title: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Url: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      ShortDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      PublishedDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      Image: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      status: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      IsActive: {
        type: DataTypes.TINYINT,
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
      IsValid: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      OrgID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      Remarks: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      CreatedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      CreatedDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      ModifiedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ModifiedDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      
    },
    {
      sequelize,
      modelName: "PressRelease",
      tableName: "pressreleases",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return PressRelease;
};