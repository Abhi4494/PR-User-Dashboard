"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ProductionCostReportClusterSubscriptionMapping extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  ProductionCostReportClusterSubscriptionMapping.init(
    {
      ClusterSubscriptionMappingID: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      
      PCRSubscriptionId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ClusterId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ClusterPrice: {
        type: DataTypes.DOUBLE(15, 2),
        allowNull: true,
      },
      StrikePrice: {
        type: DataTypes.DOUBLE(15, 2),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "ProductionCostReportClusterSubscriptionMapping",
      tableName: "pcrclustersubscriptionmapping",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return ProductionCostReportClusterSubscriptionMapping;
};
