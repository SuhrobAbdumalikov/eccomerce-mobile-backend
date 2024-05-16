import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { PRODUCT_MODEL } from "../modules";

export const ProductController = {
  //! create product
  createProduct: async (req: Request, res: Response) => {
    try {
      const { name, description, price, category, image, quantity, rating } =
        req.body;

      if (
        !name ||
        !description ||
        !price ||
        !category ||
        !image ||
        !quantity ||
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
            quantity,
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
  },

  //! get all products
  getAllProducts: async (req: Request, res: Response) => {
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
  },

  //! get single product
  getSingleProduct: async (req: Request, res: Response) => {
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
  },

  //! update product
  updateProduct: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { name, description, price, category, image, quantity, rating } =
        req.body;
      const product = await PRODUCT_MODEL.findByIdAndUpdate(id, {
        name,
        description,
        price,
        category,
        image,
        quantity,
        rating,
      });
      if (!product) {
        throw Error("Product not found");
      } else {
        return res
          .status(StatusCodes.OK)
          .json({ success: true, message: "Product updated successfully" });
      }
    } catch (error) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: error.message });
    }
  },

  //! delete product
  deleteProduct: async (req: Request, res: Response) => {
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
  },
};
