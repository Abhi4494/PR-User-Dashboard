'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Testimonial extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Testimonial.init({
    TestimonialId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
     
      Name: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Rating: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      Content: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      ImageUrl: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Designation: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      IsValid: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      IsActive: {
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
      TestimonialType: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },
  }, {
    sequelize,
    modelName: 'Testimonial',
    tableName:"testimonial",
    freezeTableName:true,
    timestamps:false
  });
  return Testimonial;
};