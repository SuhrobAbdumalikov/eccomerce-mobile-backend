import AuthRoute from "./auth.route";
import ProductRoute from "./product.route";
import UploadRoute from "./upload.route";
import UserRoute from "./user.route";

import { PATH } from "../constants";

export const routes = [
  {
    path: PATH.AUTH,
    route: AuthRoute,
  },
  {
    path: PATH.PRODUCTS,
    route: ProductRoute,
  },
  {
    path: PATH.UPLOAD,
    route: UploadRoute,
  },
  {
    path: PATH.USERS,
    route: UserRoute,
  },
];
