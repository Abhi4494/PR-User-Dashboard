"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class PcrReportFaq extends Model {
    static associate(models) {
      // define association here
    }
  }
  PcrReportFaq.init(
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      report_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      faq_heading: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      faq_content: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      IsActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal("GETDATE()"),
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal("GETDATE()"),
      },
      CreatedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ModifiedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      is_delete: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: "PcrReportFaq",
      tableName: "pcr_report_faq",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return PcrReportFaq;
};
