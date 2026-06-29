'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PriceTrendsMrrMapping extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  PriceTrendsMrrMapping.init({
    PtMrrId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      ProductID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      MrrReportID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      InfoId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
  }, {
    sequelize,
    modelName: 'PriceTrendsMrrMapping',
    tableName: 'PriceTrendsMrrMapping',
    freezeTableName: true,
    timestamps: false,
  });
  return PriceTrendsMrrMapping;
};