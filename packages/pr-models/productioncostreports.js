"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ProductionCostReports extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  ProductionCostReports.init(
    {
      PCReportID: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      
      CategoryID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ClusterId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      CountryID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      Quater: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Name: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      ShortName: {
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
      Url: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      SampleReportURL: {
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
      PCRStatus: {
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
      IsActive: {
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
      parent_report_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      language_code: {
        type: DataTypes.STRING(20),
        allowNull: true,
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
      modelName: "ProductionCostReports",
      tableName: "pcreports",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return ProductionCostReports;
};
