"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ContactUs extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  ContactUs.init(
    {
      ContactUsID: {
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
      Message: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      CompanyName: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
      PhoneNumber: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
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
      designation: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
        defaultValue: null,
      },
      upload_document: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
        defaultValue: null,
      },
      is_admin_read: {
        type: DataTypes.BIGINT,
        defaultValue:0
      },
      inqueryType: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },
    },
    {
      sequelize,
      modelName: "ContactUs",
      tableName: "ContactUs",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return ContactUs;
};
