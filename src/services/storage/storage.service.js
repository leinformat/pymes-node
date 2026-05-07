import {
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  ListObjectsV2Command,
} from "@aws-sdk/client-s3";

import { r2Client } from "./storage.client.js";

const BUCKET = process.env.STORAGE_BUCKET_NAME;
const PUBLIC_URL = process.env.STORAGE_PUBLIC_URL;

export async function uploadFile({ key, body, contentType }) {
  await r2Client.send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: body,
      ContentType: contentType,
    })
  );

  return {
    key,
    url: `${PUBLIC_URL}/${key}`,
  };
}

export async function getFile(key) {
  return r2Client.send(
    new GetObjectCommand({
      Bucket: BUCKET,
      Key: key,
    })
  );
}

export async function deleteFile(key) {
  return r2Client.send(
    new DeleteObjectCommand({
      Bucket: BUCKET,
      Key: key,
    })
  );
}

export async function listFiles(folder = "") {
  const prefix = folder ? `${folder.replace(/\/?$/, "/")}` : "";

  const res = await r2Client.send(
    new ListObjectsV2Command({
      Bucket: BUCKET,
      Prefix: prefix,
      Delimiter: "/", // 👈 clave para no bajar subcarpetas
    })
  );

  return (res.Contents || [])
    .filter(obj => obj.Key !== prefix) // 👈 evita el "folder" vacío
    .map(obj => ({
      key: obj.Key,
      name: obj.Key.replace(prefix, ""), // solo nombre dentro de la carpeta
      size: obj.Size,
      lastModified: obj.LastModified,
      url: `${PUBLIC_URL}/${obj.Key}`,
    }));
}