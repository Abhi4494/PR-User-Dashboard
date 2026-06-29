'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class CommodityNewsLetters extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  CommodityNewsLetters.init({
    id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },

      title: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      slug: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      description: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
      },

      date: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      week: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      category_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },

      subcategory_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },

      linkedin_url: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      thumbnail_img: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      pdf: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      commodity_type: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },

      IsActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      

      IsVisibleOnWebsite: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },

      IsFollow: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },

      IsIndex: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },

      CreatedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },

      MetaTitle: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
      },

      MetaDescription: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
      },

      MetaKeywords: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
      },

      CanonicalUrl: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
      },

      BreadCrumb: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
      },

      MetaScripts: {
        type: DataTypes.TEXT("long"),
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
      ModifiedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      IsValid: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      Status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },

  }, {
    sequelize,
    modelName: 'CommodityNewsLetters',
    tableName: "commodity_newsletters",
    freezeTableName:true,
    timestamps:false
  });
  return CommodityNewsLetters;
};