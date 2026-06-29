'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PriceTrendProductDetail extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  PriceTrendProductDetail.init({
    
    id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      
      product_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      HSCode: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      ChemicalFormula: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      CASNumber: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      MolecularWeight: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      product_other_info_one: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      country_region: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      product_other_info_two: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      language_code: {
        type: DataTypes.STRING(8),
        allowNull: true,
      },
  }, {
    sequelize,
    modelName: 'PriceTrendProductDetail',
    tableName: 'PriceTrendProductDetail',
    timestamps: false,
    freezeTableName: true,
  });
  return PriceTrendProductDetail;
};