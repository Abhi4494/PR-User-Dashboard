'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Clients extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Clients.init({
    ClientID: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      Name: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      Image: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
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
      IsActive: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
  }, {
    sequelize,
    modelName: 'Clients',
    tableName: 'Clients',
    freezeTableName: true,
    timestamps: false,
  });
  return Clients;
};