const WORK_IMAGE_OVERRIDES: Record<string, string> = {
  "8u9q-chalwy": "/works/doubledice.webp",
  lrdb6i8vth: "/works/parasite.webp",
  "4aceo3yn7ad": "/works/hoh.webp",
};

const getWorkImage = (
  id: string,
  image?: { url: string }[],
) =>
  WORK_IMAGE_OVERRIDES[id] ??
  image?.[0]?.url ??
  "/no_image.png";

const normalizeWorkBody = (body: string) =>
  body.replace(/\\n/g, "\n");

export {
  getWorkImage,
  normalizeWorkBody,
  WORK_IMAGE_OVERRIDES,
};
