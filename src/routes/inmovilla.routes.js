import express from "express";
import { callInmovilla } from "../services/inmovilla.service.js";

const router = express.Router();

router.get("/properties", async (req, res) => {
  try {
    const page = parseInt(req.query.page || 1);
    const limit = parseInt(req.query.limit || 20);
    const where = req.query.where || "keyacci=1";

    const pos = (page - 1) * limit + 1;

    const data = await callInmovilla([
      {
        tipo: "paginacion",
        posinicial: pos,
        numelementos: limit,
        where,
        orden: "fechaact desc",
      },
    ]);

    res.json(data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Inmovilla error" });
  }
});

export default router;
