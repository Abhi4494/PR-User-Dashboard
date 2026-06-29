'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Faq extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Faq.init({
    	PCRFaqId: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      
      TypeId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      ContentId: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      FaqHeading: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      FaqContent: {
        type: DataTypes.TEXT,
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
  }, {
    sequelize,
    modelName: 'Faq',
    tableName:"faqs",
    freezeTableName:true,
    timestamps:false
  });
  return Faq;
};