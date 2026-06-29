'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class UserProfile extends Model {
    static associate(models) {
      // define association here
    }
  }
  UserProfile.init(
    {
      UserID: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      RegistrationId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      JobTitle: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      CompanyName: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      Country: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      IsValid: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      OrgID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      Remarks: {
        type: DataTypes.STRING,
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
      ProductIds: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      OtherProduct: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "UserProfile",
      tableName: "UserProfile",
      freezeTableName: true,
      timestamps: false,
    }
  );
  return UserProfile;
};
