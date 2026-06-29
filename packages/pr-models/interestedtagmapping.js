'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class InterestedTagMapping extends Model {
    static associate(models) {
      // define association here
    }
  }
  InterestedTagMapping.init(
    {
      ItId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      UserId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      InterestedTagId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "InterestedTagMapping",
      tableName: "InterestedTagMapping",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return InterestedTagMapping;
};
