'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Products extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Products.init(
    {
      ProductID: {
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
      Name: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      UnitId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      PCReportDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      MRReportDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      AnalyticsDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      LineReportDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      CostModelsDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      TableData: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      KeyQuestion: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      OtherDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Image: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Url: {
        type: DataTypes.TEXT,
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
      IsAvailableForPCR: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      IsAvailableForPriceTrand: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      ProductClusterId: {
        type: DataTypes.TINYINT,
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
      Heading: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      HeadingForProductionCost: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      isHistoricalShow: {
        type: DataTypes.BIGINT,
        defaultValue: 1,
      },
      latest_news_limit: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 5,
      },
      latest_news_days_back: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 90,
      },

    },
    {
      sequelize,
      modelName: "Products",
      tableName: "products",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return Products;
};