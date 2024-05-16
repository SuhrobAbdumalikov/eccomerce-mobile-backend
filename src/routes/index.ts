import AuthRoute from "./auth.route";
import ProductRoute from "./product.route";
import UploadRoute from "./upload.route";

import { PATH } from "../constants";

export const routes = [
  {
    path: PATH.AUTH,
    route: AuthRoute,
  },
  {
    path: PATH.PRODUCT,
    route: ProductRoute,
  },
  {
    path: PATH.UPLOAD,
    route: UploadRoute,
  },
];
