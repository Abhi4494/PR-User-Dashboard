"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ManufacturingPlantProjectReportOrders extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  ManufacturingPlantProjectReportOrders.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },

      unique_order_id: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },

      invoice_id: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },

      order_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        defaultValue: null,
      },

      full_name: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      mobile: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      company_name: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      ReportId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      LicenseId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ClusterId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      user_license_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },

      order_status: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },

      report_data: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
      },

      cluster_with_license: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
      },

      created_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal('GETDATE()'),
      },

      updated_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal('GETDATE()'),
      },
      total_order_amount: {
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "ManufacturingPlantProjectReportOrders",
      tableName: "manufacturing_plant_project_report_orders",
      freezeTableName: true,
      timestamps: false
    }
  );
  return ManufacturingPlantProjectReportOrders;
};
