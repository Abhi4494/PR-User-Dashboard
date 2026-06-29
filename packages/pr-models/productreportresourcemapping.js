'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ProductReportResourceMapping extends Model {
    static associate(models) {
      // Polymorphic via (owner_type, owner_id); no FK associations defined.
    }
  }
  ProductReportResourceMapping.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      // 1 = Price Trend Product, 2 = PCR Product, 3 = MRR Report, 4 = PCR Report
      owner_type: {
        type: DataTypes.TINYINT,
        allowNull: false,
      },
      // ProductID / ReportId / PCReportID depending on owner_type
      owner_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      // Each column stores a JSON-stringified array of strings.
      primary_raw_material: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      feedstocks: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      downstream_applications: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      suppliers: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      IsActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      is_delete: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 0,
      },
      CreatedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ModifiedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'ProductReportResourceMapping',
      tableName: 'product_report_resource_mapping',
      freezeTableName: true,
      timestamps: false,
    }
  );
  return ProductReportResourceMapping;
};
