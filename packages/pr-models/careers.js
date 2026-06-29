"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Careers extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Careers.init(
    {
      CareerID: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      Name: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Description: {
        type: DataTypes.TEXT('long'),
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
      Location: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      department_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      role_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      location_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      experience_required: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      job_type: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      work_mode: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Careers",
      tableName:"Careers",
      freezeTableName:true,
      timestamps:false
    }
  );
  return Careers;
};
