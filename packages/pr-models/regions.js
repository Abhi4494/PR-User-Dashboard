'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Regions extends Model {
    static associate(models) {
      // Example association:
      // this.hasMany(models.Subregions, { foreignKey: 'region_id' });
    }
  }

  Regions.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal('GETDATE()'),
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal('GETDATE()'),
      },
    },
    {
      sequelize,
      modelName: 'Regions',
      tableName: 'regions',
      freezeTableName: true,
      timestamps: false, // since you are defining created_at/updated_at manually
    }
  );

  return Regions;
};
