export const formatImage = (imagePath) => {
  if (!imagePath) return "";
  // replace backslashes with forward slashes
  let formattedPath = imagePath.replace(/\\/g, "/");
  // ensure it starts with a slash
  if (!formattedPath.startsWith("/")) {
    formattedPath = "/" + formattedPath;
  }
  // replace /images with /uploads if legacy
  formattedPath = formattedPath.replace("/images", "/uploads");
  return formattedPath;
};
