'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PriceTrendsPCRMapping extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  PriceTrendsPCRMapping.init({
    PtPCRId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      ProductID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      PCReportID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      InfoId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
  }, {
    sequelize,
    modelName: 'PriceTrendsPCRMapping',
    tableName: 'PriceTrendsPCRMapping',
    freezeTableName: true,
    timestamps: false,
  });
  return PriceTrendsPCRMapping;
};