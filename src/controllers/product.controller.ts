import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { LIKED_PRODUCT_MODEL, PRODUCT_MODEL, USER_MODEL } from "../modules";
import { ROLES } from "../constants";

export class ProductController {
  //! create product
  public static async createProduct(req: Request, res: Response) {
    try {
      const { name, description, price, category, image, rating, old_price } =
        req.body;

      if (
        !name ||
        !description ||
        !price ||
        !category ||
        !image ||
        !old_price ||
        !rating
      ) {
        throw Error("All fields are required");
      } else {
        const checkProduct = await PRODUCT_MODEL.findOne({ name });
        if (!checkProduct) {
          const product = await PRODUCT_MODEL.create({
            name,
            description,
            price,
            category,
            image,
            old_price,
            rating,
          });

          res.status(StatusCodes.CREATED).json({
            success: true,
            message: "Product created successfully",
            data: product,
          });
        } else {
          throw Error("Product already exists");
        }
      }
    } catch (error) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: error.message });
    }
  }

  //! get all products
  public static async getAllProducts(req: Request, res: Response) {
    try {
      const products = await PRODUCT_MODEL.find();
      if (!products) {
        throw Error("Products not found");
      } else {
        return res
          .status(StatusCodes.OK)
          .json({ success: true, data: products });
      }
    } catch (error) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: error.message });
    }
  }

  //! get single product
  public static async getSingleProduct(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const product = await PRODUCT_MODEL.findById(id);
      if (!product) {
        throw Error("Product not found");
      } else {
        return res
          .status(StatusCodes.OK)
          .json({ success: true, data: product });
      }
    } catch (error) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: error.message });
    }
  }

  //! update product
  public static async updateProduct(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { name, description, price, category, image, old_price, rating } =
        req.body;
      const product = await PRODUCT_MODEL.findByIdAndUpdate(id, {
        name,
        description,
        price,
        category,
        image,
        old_price,
        rating,
      });
      if (!product) {
        throw Error("Product not found");
      } else {
        return res.status(StatusCodes.OK).json({
          success: true,
          message: "Product updated successfully",
          data: product,
        });
      }
    } catch (error) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: error.message });
    }
  }

  //! delete product
  public static async deleteProduct(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const product = await PRODUCT_MODEL.findByIdAndDelete(id);
      if (!product) {
        throw Error("Product not found");
      } else {
        return res
          .status(StatusCodes.OK)
          .json({ success: true, message: "Product deleted successfully" });
      }
    } catch (error) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: error.message });
    }
  }

  //! like product
  public static async likeProduct(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const product = await PRODUCT_MODEL.findById(id);
      if (!product) {
        throw Error("Product not found");
      }

      await LIKED_PRODUCT_MODEL.create({
        userId: req.body.user._id,
        productId: product._id,
      });

      return res
        .status(StatusCodes.OK)
        .json({ success: true, message: "Successfully liked" });
    } catch (error) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: error.message });
    }
  }

  //! get liked products
  public static async likedProducts(req: Request, res: Response) {
    try {
      const { userId } = req.query as { userId?: string };
      if (req.body.user.role === ROLES.SUPER_ADMIN) {
        if (!userId) {
          throw Error("User id not found");
        }

        const user = await USER_MODEL.findById(userId);
        if (!user) {
          throw Error("User not found");
        }

        return res.status(StatusCodes.OK).json({
          success: true,
          data: await LIKED_PRODUCT_MODEL.find({ userId: user._id }),
        });
      }

      return res.status(StatusCodes.OK).json({
        success: true,
        data: await LIKED_PRODUCT_MODEL.find({ userId: req.body.user._id }),
      });
    } catch (error) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: error.message });
    }
  }

  //! save cart
  public static async saveCart(req: Request, res: Response) {}

  //! get saved carts
  public static async getSavedCarts(req: Request, res: Response) {}
}
