'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ReportAuthor extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  ReportAuthor.init({
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },

      author_name: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },

      author_slug: {
        type: DataTypes.STRING(250),
        allowNull: true,
      },

      designation: {
        type: DataTypes.STRING(250),
        allowNull: true,
      },

      profile_image: {
        type: DataTypes.STRING(500),
        allowNull: true,
      },

      short_description: {
        type: DataTypes.STRING(500),
        allowNull: true,
      },

      description: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
      },

      areas_of_expertise: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
      },

      past_experience: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
      },

      education: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
      },

      linkedin_url: {
        type: DataTypes.TEXT("long"),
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

      CreatedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },

      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal('SYSDATETIME()'),
      },

      ModifiedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },

      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal('SYSDATETIME()'),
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

  }, {
    sequelize,
    modelName: 'ReportAuthor',
    tableName: "report_author",
    freezeTableName: true,
    timestamps: false,
  });
  return ReportAuthor;
};
