"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ManufacturingPlantProjectPaymentDetails extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  ManufacturingPlantProjectPaymentDetails.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },

      mfg_order_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },

      stripe_session_id: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      stripe_transaction_id: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      payment_status: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },

      created_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal('GETDATE()'),
      },

      updated_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal('GETDATE()'),
      },
    },
    {
      sequelize,
      modelName: "ManufacturingPlantProjectPaymentDetails",
      tableName: "manufacturing_plant_project_report_payment_details",
      freezeTableName: true,
      timestamps: false
    }
  );
  return ManufacturingPlantProjectPaymentDetails;
};
