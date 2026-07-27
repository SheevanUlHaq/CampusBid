import cloudinary from "../config/cloudinary.js";

function uploadBufferToCloudinary(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "campusbid/listings" },
      (error, result) => {
        if (error) reject(error);
        else resolve(result.secure_url);
      },
    );
    stream.end(buffer);
  });
}

async function uploadImages(files) {
  return Promise.all(
    files.map((file) => uploadBufferToCloudinary(file.buffer)),
  );
}

export default uploadImages;
