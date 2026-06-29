"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class MrrKeySubFeatures extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  MrrKeySubFeatures.init(
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      key_feature_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      IsActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal('GETDATE()'),
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal('GETDATE()'),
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
        defaultValue: false,
      },
      sequence_order: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
      },
    },
    {
      sequelize,
      modelName: "MrrKeySubFeatures",
      tableName:"mrr_key_subfeatures",
      freezeTableName:true,
      timestamps:false
    }
  );
  return MrrKeySubFeatures;
};
