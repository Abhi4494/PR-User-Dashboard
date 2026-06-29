'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PcrKeySubChildFeatures extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  PcrKeySubChildFeatures.init({
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true
    },
    key_feature_id: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    key_subfeature_id: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    IsActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: 1
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: sequelize.literal('GETDATE()')
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: sequelize.literal('GETDATE()')
    },
    CreatedBy: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    ModifiedBy: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    is_delete: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: 0
    }


  }, {
    sequelize,
    modelName: 'PcrKeySubChildFeatures',
    tableName: "pcr_key_subchildfeatures",
    freezeTableName:true,
    timestamps:false
  });
  return PcrKeySubChildFeatures;
};