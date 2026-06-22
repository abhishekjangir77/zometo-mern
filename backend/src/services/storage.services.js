const ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey: process.env.imagekit_api_key,
  privateKey: process.env.imagekit_api_secret,
  urlEndpoint: process.env.imagekit_url_endpoint,
});

async function uploadFile(file, fileName) {
  const upload = await imagekit.upload({
    file: file,
    fileName: fileName,
  });

  return upload;
}

module.exports = {
  uploadFile,
};
