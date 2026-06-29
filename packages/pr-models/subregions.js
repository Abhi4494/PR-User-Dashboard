'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Subregions extends Model {
    static associate(models) {
      // Association: Subregion belongs to Region
      this.belongsTo(models.Regions, { 
        foreignKey: 'region_id', 
        as: 'region' 
      });
    }
  }

  Subregions.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      region_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'regions', // refers to table name
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT', // prevent deletion if region is used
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
      modelName: 'Subregions',
      tableName: 'subregions',
      freezeTableName: true,
      timestamps: false, // since we define created_at / updated_at manually
    }
  );

  return Subregions;
};
