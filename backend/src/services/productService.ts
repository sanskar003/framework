import { AppError } from "../middleware/AppError";
import Product, { IProductImage } from "../models/Product"
import { uploadToCloudinary } from "./cloudinaryService";

export const productService = async (productCode: string) => {
    let product = await Product.findOne({ productCode });
    if (!product) {
        throw new AppError("Product not found", 404)
    }
    return product;
}

export const uplodeProductImageService = async (
    productCode: string,
    imageType: string,
    buffer: Buffer,
) => {
    let product = await Product.findOne({ productCode })
    if (!product) {
        throw new Error("Product not found")
    }

    const alreadyExist = product.images.some((image: IProductImage) => image.imageType === imageType)
    if (alreadyExist) {
        throw new Error("This image is already been registered")
    }

    const result = await uploadToCloudinary(
        buffer,
        `assembly-tracker/products/${productCode}`
    )


    product.images.push({
        imageType,
        imageUrl: result.secure_url,
        publicId: result.public_id,
    })

    await product.save()

    return result;
}

export const uploadProductImagesService = async (
    productCode: string,
    files: Express.Multer.File[] // FIXED: Accept a dynamic flat array instead of an object map
) => {
    const product = await Product.findOne({ productCode });
    if (!product) {
        throw new AppError("Product not found", 404);
    }

    const uploaded = [];
    const failed = [];

    // FIXED: Loop over the array directly to read dynamic form keys automatically
    for (const file of files) {
        const imageType = file.fieldname; // e.g., "MAIN_FRAME", "BUTTON_LAYER"

        // Check if an image of this type already exists in the product database array
        const alreadyExist = product.images.some(
            (image: IProductImage) => image.imageType === imageType
        );

        if (alreadyExist) {
            failed.push({
                imageType,
                code: "IMAGE_ALREADY_EXISTS",
                message: "Image already exists"
            });
            continue;
        }

        try {
            const result = await uploadToCloudinary(
                file.buffer,
                `assembly-tracker/products/${productCode}`
            );

            product.images.push({
                imageType,
                imageUrl: result.secure_url,
                publicId: result.public_id
            });

            uploaded.push({
                imageType,
                imageUrl: result.secure_url,
                publicId: result.public_id
            });
        } catch (error) {
            console.log(`Failed to upload ${imageType}:`, error);

            failed.push({
                imageType,
                code: "IMAGE_UPLOAD_FAILED",
                message: "Image Upload failed",
            });
        }
    }
    
    // Save to database only if any updates occurred successfully
    if (uploaded.length > 0) {
        await product.save();
    }

    return { uploaded, failed };
};
