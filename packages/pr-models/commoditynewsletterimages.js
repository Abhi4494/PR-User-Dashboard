'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class CommodityNewsLetterImages extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  CommodityNewsLetterImages.init({
    id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },

      commodity_newsletter_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },

      image_path: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal('SYSDATETIME()'),
      },

      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal('SYSDATETIME()'),
      },
  }, {
    sequelize,
    modelName: 'CommodityNewsLetterImages',
     tableName: "commodity_newsletter_images",
    freezeTableName:true,
    timestamps:false
  });
  return CommodityNewsLetterImages;
};