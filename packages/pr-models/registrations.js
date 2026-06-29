'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Registrations extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Registrations.init(
    {
      RegistrationID: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      Name: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Email: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      MobileNumber: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Landline: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Password: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      UserType: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      Gender: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      LoginGuid: {
        type: DataTypes.UUID, // UUID in Sequelize maps to uniqueidentifier
        defaultValue: null,
        allowNull: true,
      },
      IsProfileComplete: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      IsExport: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      IsLogin: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      IsValid: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true,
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
      Bio: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Image: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      IsTermAccepted: {
         type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: "Registrations",
      tableName:"Registrations",
      freezeTableName:true,
      timestamps:false
    }
  );
  return Registrations;
};