import { Router } from "express";


export const router = Router();

// Health/Test Route
router.get("/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API OK ✅",
  });
});


const moduleRoutes: Array<{
  path: string;
  route: Router;
}> = [
    // example

    // {
    //   path: '/user',
    //   route: userRoutes
    // },


  ];

// moduleRoutes.forEach(route => router.use(route.path, route.route))

// Register module routes safely
moduleRoutes.forEach((moduleRoute) => {
  if (moduleRoute?.path && moduleRoute?.route) {
    router.use(moduleRoute.path, moduleRoute.route);
  }
});
export default router;