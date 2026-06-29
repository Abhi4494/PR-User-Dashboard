'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PCRAddOnMappings extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  PCRAddOnMappings.init({
    PCRAddOnMappingID: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      PCRSubscriptionId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      AddOnCategoryID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },

  }, {
    sequelize,
    modelName: 'PCRAddOnMappings',
    tableName: 'PCRAddOnMappings',
    freezeTableName: true,
    timestamps: false,
  });
  return PCRAddOnMappings;
};