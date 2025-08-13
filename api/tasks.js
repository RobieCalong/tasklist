import express, { Router } from "express";

import getUserFromToken from "#middleware/getUserFromToken";
import requireUser from "#middleware/requireUser";
import requireBody from "#middleware/requireBody";

import {
  createTask,
  getTaskById,
  getTasksByUserId,
  updateTaskByTaskId,
  deleteTaskByTaskId,
} from "#db/queries/tasks";
import { getUserIdByTaskId } from "#db/queries/users";

const router = express(Router());

router.use(getUserFromToken);
router.use(requireUser);

//      /tasks
router
  .route("/")
  .get(async (req, res) => {
    //comes from middleware getUserFromToken() derived from token
    // req.user.id
    const id = req.user.id;

    const tasks = await getTasksByUserId(id);
    res.status(200).json(tasks);
  })
  .post(requireBody(["title", "done"]), async (req, res) => {
    //comes from middleware getUserFromToken() derived from token
    // req.user.id
    const userId = req.user.id;

    const { title, done } = req.body;

    const task = await createTask(title, done, userId);
    res.status(201).json(task);
  });

//   PUT /tasks/:id updates the specific task owned by the logged-in user
// sends 400 if request body does not include title and done
// sends 403 Forbidden if user does not own this task
router.param("id", async (req, res, next, id) => {
  if (!/^\d+$/.test(id)) {
    return res.status(400).send("id must be a positive integer");
  }

  const task = await getTaskById(id);
  if (!task) return res.status(404).send("Task not found");

  req.task = task;
  next();
});

router
  .route("/:id")
  .get((req, res) => {
    res.status(200).json(req.task);
  })
  .put(requireBody(["title", "done"]), async (req, res) => {
    //got this from router.param("id"
    const taskId = req.task.id;

    const userId = await getUserIdByTaskId(taskId);
    // console.log(userId);

    //compare  req.user.id -to- userId.user_id
    if (req.user.id != userId.user_id) {
      res.status(403).send("Un-authorized");
    }

    const { title, done } = req.body;

    const updatedTask = await updateTaskByTaskId(
      taskId,
      title,
      done,
      req.user.id
    );
    res.status(200).send("Successfully updated Task");
  })
  .delete(async (req, res) => {
    //got this from router.param("id"
    const taskId = req.task.id;

    const userId = await getUserIdByTaskId(taskId);
    // console.log(userId);

    //compare  req.user.id -to- userId.user_id
    if (req.user.id != userId.user_id) {
      res.status(403).send("Un-authorized");
    }

    const deleteTask = await deleteTaskByTaskId(taskId);
    res.status(200).send("Successfully deleted Task");
  });

export default router;
