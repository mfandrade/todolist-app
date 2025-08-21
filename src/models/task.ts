import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class Task extends Model {
  public id!: number;
  public title!: string;
  public description?: string;
  public completed!: boolean;
}

Task.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  completed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    allowNull: false,
  }, {
    tableName: 'tasks',
    sequelize,
});
