export const getFiles = async (req, Storage) => {
  const folder = req.params?.name || "";

  const files = await Storage.listFiles(folder);
  return files;
};

export const uploadFiles = async (req, Storage) => {
  const files = req.files || [];
  const companyId = req.body?.companyId || "default";

  if (files.length === 0) {
    throw new Error("No files received");
  }

  const results = [];

  for (const file of files) {

    const safeName = file.originalname
      .normalize("NFD") // quita acentos
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9.\-_]/g, "_") // solo chars seguros
      .replace(/\s+/g, "_"); // espacios → _

    const key = `${companyId}/${Date.now()}-${safeName}`;

    const result = await Storage.uploadFile({
      key,
      body: file.buffer,
      contentType: file.mimetype,
    });

    results.push(result);
  }

  return results;
};