import express from "express";
import connectionPool from "./utils/db.mjs";

const app = express();
const port = 4001;

app.use(express.json());

app.get("/test", (req, res) => {
  return res.json("Server API is working 🚀");
});

app.get("/assignments", async (req, res) => {
  try {
    const result = await connectionPool.query(`select * from assignments`);
    return res.status(200).json({
      data: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server could not read assignment because database connection",
    });
  }
});

app.get("/assignments/:assignmentId", async (req, res) => {
  const getAssignmentId = req.params.assignmentId;

  try {
    const result = await connectionPool.query(
      `select * from assignments where assignment_id=$1`,
      [getAssignmentId],
    );
    if (!result.rows[0]) {
      return res
        .status(404)
        .json({ message: "Server could not find a requested assignment" });
    }
    return res.status(200).json({
      data: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server could not read assignment because database connection",
    });
  }
});

app.put("/assignments/:assignmentId", async (req, res) => {
  const getAssignmentId = req.params.assignmentId;
  const updatedAssignment = {
    ...req.body,
    updated_at: new Date(),
  };
  try {
    const result = await connectionPool.query(
      `
    update assignments set title = $2, content = $3, category = $4, updated_at = $5 where assignment_id = $1`,
      [
        getAssignmentId,
        updatedAssignment.title,
        updatedAssignment.content,
        updatedAssignment.category,
        updatedAssignment.updated_at,
      ],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({
        message: "Server could not find a requested assignment to update",
      });
    }
    return res.status(200).json({ message: "Updated assignment successfully" });
  } catch (error) {
    return res.status(500).json({
      message: "Server could not read assignment because database connection",
    });
  }
});

app.delete("/assignments/:assignmentId", async (req, res) => {
  const getAssignmentId = req.params.assignmentId;
  try {
    const result = await connectionPool.query(
      `
    delete from  assignments where assignment_id = $1`,
      [getAssignmentId],
    );
    if (!result.rowCount === 0) {
      return res.status(404).json({
        message: "Server could not find a requested assignment to delete",
      });
    }
    return res.status(200).json({ message: "Deleted assignment successfully" });
  } catch (error) {
    return res.status(500).json({
      message: "Server could not delete assignment because database connection",
    });
  }
});

app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
