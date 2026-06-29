"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class MrrLicenseKeySubChildFeatureMapping extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  MrrLicenseKeySubChildFeatureMapping.init(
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
      key_sub_child_feature_id: {
        type: DataTypes.BIGINT,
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
    },
    {
      sequelize,
      modelName: "MrrLicenseKeySubChildFeatureMapping",
      tableName: "mrr_license_key_sub_child_feature_mapping",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return MrrLicenseKeySubChildFeatureMapping;
};
