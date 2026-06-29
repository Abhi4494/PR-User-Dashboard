"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class MasterLanguage extends Model {
    static associate(models) {
      // define association here
    }
  }
  MasterLanguage.init(
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      LanguageName: {
        type: DataTypes.STRING(150),
        allowNull: false,
      },
      Code: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      IsActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal("GETUTCDATE()"),
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal("GETUTCDATE()"),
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
        defaultValue: 0,
      },
    },
    {
      sequelize,
      modelName: "MasterLanguage",
      tableName: "master_languages",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return MasterLanguage;
};
