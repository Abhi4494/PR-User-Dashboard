'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Miscellaneous extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Miscellaneous.init(
    {
      MiscId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      Analytics: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
        defaultValue: null,
      },
      Webmaster: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
        defaultValue: null,
      },
      RobotFile: {
        type: DataTypes.TEXT('long'),
        allowNull: true,
        defaultValue: null,
      },
    },
    {
      sequelize,
      modelName: "Miscellaneous",
      tableName:"Miscellaneous",
      freezeTableName:true,
      timestamps:false
    }
  );
  return Miscellaneous;
};