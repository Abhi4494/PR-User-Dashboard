'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class JobApplication extends Model {
    static associate(models) {
      // define associations here if needed later
    }
  }

  JobApplication.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      mobile: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      job_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      department_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      role_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      location_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      message: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      upload_file: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      apply_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal('SYSDATETIME()'),
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal('SYSDATETIME()'),
      },
    },
    {
      sequelize,
      modelName: 'JobApplication',
      tableName: 'job_application',
      freezeTableName: true,
      timestamps: false,
    }
  );

  return JobApplication;
};
