"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Setting extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Setting.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      base_year: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      historical_period: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      forecast_period: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      historical_period_start: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      historical_period_end: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      forecast_period_start: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      forecast_period_end: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      report_type: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal("SYSDATETIME()"),
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal("SYSDATETIME()"),
      },
      CreatedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ModifiedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "Setting",
      tableName: "setting",
      freezeTableName: true,
      timestamps: false
    }
  );
  return Setting;
};
