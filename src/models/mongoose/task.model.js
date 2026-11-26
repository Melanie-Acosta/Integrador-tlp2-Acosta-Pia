// * ARCHIVO A COMPLETAR
import { Schema, model } from "mongoose";
import { DataTypes } from "sequelize";
import { UserModel } from "../sequelize/user.model";

const taskSchema = new Schema(
  {
    // * title, description, status y dueDate: ya implementados
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    status: {
      type: String,
      enum: ["pending", "in_progress", "done"],
      default: "pending",
    },
    dueDate: { type: Date },

    // TODO 1: reminder: documento embebido 1:1 (sin `_id`). El campo reminder es un objeto que
    //  contiene dos campos propios: date (Date) y type (String).
reimender: { type: Date, type: String},
    // TODO 2: category (ObjectId, obligatorio (`required`), referencia (`ref`) al modelo Category).
category: {
type: Schema.DataTypes.ObjectId, required: true, ref: { model: Category }
},
    // TODO 3: owner (ObjectId, obligatorio (`required`), referencia (`ref`) al modelo User).
    owner: {
      type: Schema.DataTypes.ObjectId, required: true, ref: { model: UserModel}
    }
  },
  { timestamps: true, versionKey: false },
);

const Task = model("Task", taskSchema);

export default Task;
