"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Newsletter extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Newsletter.init(
    {
      NewsletterId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      Email: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal('GETUTCDATE()'),
      },

      updated_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal('GETUTCDATE()'),
      },

    },
    {
      sequelize,
      modelName: "Newsletter",
      tableName: "Newsletter",
      timestamps: false,  
      freezeTableName: true,
    }
  );
  return Newsletter;
};
