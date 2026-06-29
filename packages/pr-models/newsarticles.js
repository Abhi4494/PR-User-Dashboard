"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class NewsArticles extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  NewsArticles.init(
    {
      ArticleID: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      
      CategoryID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      SubCategoryID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      SubSubCategoryID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ProductID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ArticleType: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      Title: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      Url: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      ShortDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      Description: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      CardImage: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      BannerImage: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      AddedBy: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      Source: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      PublishedDate: {
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: null,
      },
      Status: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      IsActive: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      IsVisibleOnWebsite: {
        type: DataTypes.TINYINT,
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
      MetaTags: {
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
      MetaTitle: {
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
      CardAltTag: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      BannerAltTag: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "NewsArticles",
      tableName: "newsarticles",
      freezeTableName:true,
      timestamps: false,
    }
  );
  return NewsArticles;
};
