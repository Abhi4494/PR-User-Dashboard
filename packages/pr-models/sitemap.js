'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SiteMap extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  SiteMap.init({
    SiteMapId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      Url: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      ChangeFrequency: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Priorty: {
        type: DataTypes.DOUBLE(18, 2),
        allowNull: true,
      },
      IsValid: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      OrgID: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      Remarks: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      CreatedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      CreatedDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      ModifiedBy: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ModifiedDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      is_delete: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: false,
      },
      deleted_at: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },

  }, {
    sequelize,
    modelName: 'SiteMap',
    tableName:"SiteMap",
    freezeTableName:true,
    timestamps:false
  });
  return SiteMap;
};