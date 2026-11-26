// * ARCHIVO A COMPLETAR
import { DataTypes } from "sequelize";
import { sequelize } from "../../config/sequelize.js";
import { TaskModel } from "./task.model.js";
import { TagModel } from "./tag.model.js";

export const TaskTagModel = sequelize.define(
  "TaskTag",
  {
    // TODO 1: `task_id` y `tag_id`: tipo `INTEGER`, obligatorios
    //  (`allowNull`) y claves foráneas (`references`): `task_id`
    //  hacia el `id` de `TaskModel` y `tag_id` hacia el `id` de `TagModel`.
    task_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model:TaskModel, key:"id"},
    },
    tag_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model:TagModel, key:"id"},
    }
  },
  {
    // TODO 2: En las opciones del modelo, desactivar las columnas `createdAt` y `updatedAt` (`timestamps`).
    timestamps: false,
  },
);

// TODO 3: Relacionar `TaskModel` y `TagModel` (N:M, en ambos sentidos) a través de la tabla intermedia
//  `TaskTagModel`. Alias: `tags` (desde `TaskModel`) y `tasks` (desde `TagModel`). Debe usar los campos
//  `task_id` (apunta a la tarea) y `tag_id` (apunta a la etiqueta) de `TaskTagModel`.
TaskModel.belongsToMany(TagModel, {
  through: TaskTagModel,
  as:"tags",
  foreignKey:"task_id",
  otherKey: "tag_id"
});

TagModel.belongsToMany(TaskModel, {
  through: TaskTagModel,
  as:"task",
  foreignKey: "task_id",
  otherKey: "TaskTagmodel"
})