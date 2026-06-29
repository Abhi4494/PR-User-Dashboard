"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class WebsiteSetting extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  WebsiteSetting.init(
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      mobile: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      
      email: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      
      facebook_link: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      twitter_link: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      linkedin_link: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      instagram_link: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal("SYSDATETIME()"),
      },

      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal("SYSDATETIME()"),
      },
    },
    {
      sequelize,
      modelName: "WebsiteSetting",
      tableName: "website_setting",
      freezeTableName:true,
      timestamps:false
    }
  );
  return WebsiteSetting;
};
