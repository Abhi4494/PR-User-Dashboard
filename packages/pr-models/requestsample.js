"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class RequestSample extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  RequestSample.init(
    {
      RequestSampleId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      Name: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      Email: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      CountryID: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      MobileNumber: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      JobTitle: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      CompanyName: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      SpecificRequest: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      TypeId: {
        type: DataTypes.INTEGER,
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
      ReportId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      is_admin_read: {
        type: DataTypes.BIGINT,
        defaultValue:0
      },
    },
    {
      sequelize,
      modelName: "RequestSample",
      tableName: "RequestSample",
      freezeTableName: true,
      timestamps:false
    }
  );
  return RequestSample;
};
