import { Router, type IRouter } from "express";
import healthRouter from "./health";
import mosqueRouter from "./mosques";
import prayerRouter from "./prayers";

const router: IRouter = Router();

router.use(healthRouter);
router.use(mosqueRouter);
router.use(prayerRouter);

export default router;
