import React, { useState } from "react";
import { uploadBulkProductImage } from "../services/api";
import { REMOTE_CONTROL_V1 } from "../types/productImages"



export default function ProductImageUpload() {
    const [selectedImages, setSelectedImages] = useState<Record<string, File | null>>({});
    const [imagePreview, setImagePreview] = useState<Record<string, string | null>>({});
    const [isUploading, setIsUploading] = useState(false);

    const handleImage = (event: React.ChangeEvent<HTMLInputElement>, imageType: string) => {
        const file = event.target.files?.[0];
        if (file) {
            setSelectedImages((prev) => ({ ...prev, [imageType]: file }));
            setImagePreview((prev) => ({ ...prev, [imageType]: URL.createObjectURL(file) }));
        }
    };

    const handleUploadAll = async () => {
        try {
            setIsUploading(true);

            // Fires the bulk upload using our non-hardcoded structure
            const response = await uploadBulkProductImage("REMOTE-CONTROL-V1", selectedImages);
            console.log("Upload Success Data:", response);

            alert("All images uploaded successfully!");
        } catch (error) {
            alert("Failed to complete bulk upload.");
        } finally {
            setIsUploading(false);
            setImagePreview({})
        }
    };

    const isUploadDisabled = !Object.values(selectedImages).some((file) => file !== null) || isUploading;

    return (
        <section className="min-h-full bg-slate-50 p-6">
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800"> Product Images </h1>
                    <p className="mt-1 text-sm text-slate-500"> Upload and manage images used for assembly tracking. </p>
                </div>
            </div>

            <div className="mb-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400"> Product </p>
                <h2 className="mt-1 text-lg font-semibold text-slate-800"> REMOTE-CONTROL-V1 </h2>
            </div>

            {/* Grid rendering looping over the exported constants list */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-2 sm:gap-5 md:gap-5 lg:gap-5">
                {/* FIXED: Changed from PRODUCT_IMAGE_TYPES to REMOTE_CONTROL_V1 */}
                {REMOTE_CONTROL_V1.map((imageType) => (
                    <div key={imageType} className="rounded-lg border border-slate-200 bg-white p-2 sm:p-5 md:p-5 lg:p-5 shadow-sm">
                        <div className="mb-4 flex justify-between items-center">
                            <div>
                                <h2 className="text-sm font-semibold text-slate-800">
                                    {imageType.replaceAll("_", " ")}
                                </h2>
                            </div>
                            <span className="hidden sm:block md:block lg:block rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-500">
                                {imageType}
                            </span>
                        </div>

                        <div className="mb-4 flex h-30 sm:h-44 md:h-44 lg:h-44 items-center justify-center overflow-hidden rounded-md border border-dashed border-slate-300 bg-slate-50">
                            {imagePreview[imageType] ? (
                                <img className="h-full w-full object-contain" src={imagePreview[imageType]!} alt={imageType} />
                            ) : (
                                <div className="text-center">
                                    <p className="text-sm font-medium text-slate-400"> No image selected </p>
                                    <p className="mt-1 text-xs text-slate-400"> Upload a product reference image </p>
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-3">
                            <label className="flex-1 cursor-pointer rounded-md border border-slate-300 bg-white px-1 py-1 text-center text-sm font-medium text-slate-600 transition hover:bg-slate-50">
                                Choose Image
                                <input className="hidden" type="file" accept="image/*" onChange={(event) => handleImage(event, imageType)} />
                            </label>
                        </div>
                    </div>
                ))}
            </div>

            <div className="w-full h-14 flex justify-center items-center bg-white mt-4 py-5 sm:py-7 md:py-7 lg:py-7 rounded-md border border-slate-200 shadow-sm">
                <button
                    className="rounded-2xl w-40 h-10 bg-slate-800 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                    onClick={handleUploadAll}
                    disabled={isUploadDisabled}
                >
                    {isUploading ? "Uploading..." : "Upload All Images"}
                </button>
            </div>
        </section>
    );
}