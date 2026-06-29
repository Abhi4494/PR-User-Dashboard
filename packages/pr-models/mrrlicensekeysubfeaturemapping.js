"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class MrrLicenseKeySubFeatureMapping extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  MrrLicenseKeySubFeatureMapping.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      license_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      key_feature_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      key_subfeature_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal("SYSDATETIME()"),
        allowNull: false,
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal("SYSDATETIME()"),
        allowNull: false,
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
      modelName: "MrrLicenseKeySubFeatureMapping",
      tableName: "mrr_license_key_subfeature_mapping",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return MrrLicenseKeySubFeatureMapping;
};
