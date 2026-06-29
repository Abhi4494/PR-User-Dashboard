'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class HistoricalPriceTrendProduct extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  HistoricalPriceTrendProduct.init({
    id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      
      product_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      sub_title: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      language_code: {
        type: DataTypes.STRING(8),
        allowNull: true,
      },
      sequence_no: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },

  }, {
    sequelize,
    modelName: 'HistoricalPriceTrendProduct',
    tableName: 'HistoricalPriceTrendProduct',
    timestamps: false,
    freezeTableName: true,
  });
  return HistoricalPriceTrendProduct;
};