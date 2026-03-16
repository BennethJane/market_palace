const { Sequelize, DataTypes, Model } = require('sequelize');
const sequelize = require('../database/database');

class product extends Model {}

product.init(
  {
    // Model attributes are defined here
    id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.UUID,
        defaultValue:DataTypes.UUIDV4
      },
      productName: {
        type: Sequelize.STRING,
        allowNull:false,
        defaultValue:DataTypes.UUIDV4
      },
      image: {
        type: DataTypes.STRING,
        allowNull:false
        
      },

      description:{
      type:DataTypes.STRING,
      allowNull:false
      },

      price:{
        type:DataTypes.STRING,
        allowNull:false
      },
      createdAt: {
        allowNull: false,
        type: DataTypes.DATE
      },
      updatedAt: {
        allowNull: false,
        type: DataTypes.DATE
      }
  },
  {
    // Other model options go here
    sequelize, // We need to pass the connection instance
    modelName:'product' , // We need to choose the model name
  },
);

module.exports=product