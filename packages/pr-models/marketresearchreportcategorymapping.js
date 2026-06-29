'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class MarketResearchReportCategoryMapping extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  MarketResearchReportCategoryMapping.init({
    MRRCMId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
    MRRReportId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
    CategoryId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
  }, {
    sequelize,
    modelName: 'MarketResearchReportCategoryMapping',
    tableName:"mrrreportcategorymapping",
    freezeTableName:true,
    timestamps: false,
  });
  return MarketResearchReportCategoryMapping;
};