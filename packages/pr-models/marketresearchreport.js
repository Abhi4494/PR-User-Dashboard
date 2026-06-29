"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class MarketResearchReport extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  MarketResearchReport.init(
    {
      ReportId: {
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
      ShortTitle: {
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
      TableOfContent: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      AnalysisPreview: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Image: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      IsPublished: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      ReportType: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      TotalPages: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      TotalPagesDisplay: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      NumberOfDays: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      Status: {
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
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      IsValid: {
        type: DataTypes.BIGINT,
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
      PRId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ArticleID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ClusterId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      MRRType: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ImageAltTag: {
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
      modelName: "MarketResearchReport",
      tableName: "mrrreports",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return MarketResearchReport;
};
