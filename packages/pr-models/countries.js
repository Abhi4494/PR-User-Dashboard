"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Countries extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Countries.init(
    {
      CountryID: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      
      CountryName: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      CountryShortName: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      Url: {
        type: DataTypes.TEXT,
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
        defaultValue: sequelize.literal('GETDATE()'),
      },
      ModifiedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ModifiedDate: {
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: sequelize.literal('GETDATE()'),
      },
      region_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
        defaultValue:null
      },
      subregion_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
        defaultValue:null
      },
    },
    {
      sequelize,
      modelName: "Countries",
      tableName: "countries",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return Countries;
};
