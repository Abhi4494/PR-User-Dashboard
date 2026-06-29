"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ProductLocationMappings extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  ProductLocationMappings.init(
    {
      ProductLocationMappingId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      ProductId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ProductGradeId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      LocationId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      LocationData: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "ProductLocationMappings",
      tableName: "ProductLocationMappings",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return ProductLocationMappings;
};
