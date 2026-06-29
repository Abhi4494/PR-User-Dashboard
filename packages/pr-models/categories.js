'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Categories extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Categories.init(
    {
      CategoryId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      CategoryName: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Url: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      ParentCategory: {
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
      CategoryIcon: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      CategoryImage: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      ImageAltTag: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      IconAltTag: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      ShortDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
      },

      PriceMetaTitle: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      PriceMetaKeywords: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      PriceCanonicalUrl: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      PriceBreadCrumb: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      PriceMetaDescription: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      PriceMetaTags: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      PriceIsFollow: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      PriceIsIndex: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },

      PcrMetaTitle: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      PcrMetaKeywords: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      PcrCanonicalUrl: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      PcrBreadCrumb: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      PcrMetaDescription: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      PcrMetaTags: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      PcrIsFollow: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      PcrIsIndex: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },

      MfgMetaTitle: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      MfgMetaKeywords: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      MfgCanonicalUrl: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      MfgBreadCrumb: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      MfgMetaDescription: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      MfgMetaTags: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      MfgIsFollow: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      MfgIsIndex: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "Categories",
      tableName: "categories",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return Categories;
};