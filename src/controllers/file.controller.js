import * as fileProcess from "../application/fileProcessor.js";

export const list = async (req, res, Storage) => {
  try {
    const response = await fileProcess.getFiles(req,Storage);

    res.status(200).json({
      success: true,
      data: response || [],
    });

  } catch (err) {
    console.log(err.message);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const upload = async (req, res, Storage) => {
  try {
    const response = await fileProcess.uploadFiles(req, Storage);

    res.status(200).json({
      success: true,
      data: response,
    });

  } catch (err) {
    console.log(err.message);

    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};