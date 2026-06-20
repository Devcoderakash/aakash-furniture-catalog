import { google } from "googleapis";
import { Readable } from "stream";

// Helper to initialize the Drive client
const getDriveClient = () => {
  const clientId = process.env.GOOGLE_DRIVE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_DRIVE_CLIENT_SECRET;
  const refreshToken = process.env.GOOGLE_DRIVE_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error(
      "Missing GOOGLE_DRIVE_CLIENT_ID, GOOGLE_DRIVE_CLIENT_SECRET, or GOOGLE_DRIVE_REFRESH_TOKEN in .env",
    );
  }

  const oauth2Client = new google.auth.OAuth2(
    clientId,
    clientSecret,
    "https://developers.google.com/oauthplayground", // standard redirect URI for refresh token setup
  );

  oauth2Client.setCredentials({
    refresh_token: refreshToken,
  });

  return google.drive({ version: "v3", auth: oauth2Client });
};

/**
 * Gets a folder by name inside a parent folder, or creates it if it doesn't exist.
 */
export const getOrCreateFolder = async (folderName: string, parentFolderId?: string) => {
  const drive = getDriveClient();
  const rootId = parentFolderId || process.env.GOOGLE_DRIVE_FOLDER_ID;

  if (!rootId) {
    throw new Error("Missing GOOGLE_DRIVE_FOLDER_ID in .env");
  }

  // Check if folder exists
  const query = `name='${folderName}' and '${rootId}' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false`;
  const res = await drive.files.list({
    q: query,
    fields: "files(id, name)",
    spaces: "drive",
  });

  if (res.data.files && res.data.files.length > 0) {
    return res.data.files[0].id!;
  }

  // Create the folder
  const folderMetadata = {
    name: folderName,
    mimeType: "application/vnd.google-apps.folder",
    parents: [rootId],
  };

  const folder = await drive.files.create({
    requestBody: folderMetadata,
    fields: "id",
  });

  return folder.data.id!;
};

/**
 * Uploads a file buffer to Google Drive inside a specific folder and returns the public URL.
 */
export const uploadFileToDrive = async (
  fileBuffer: Buffer,
  mimeType: string,
  fileName: string,
  folderId: string,
) => {
  const drive = getDriveClient();

  const fileMetadata = {
    name: fileName,
    parents: [folderId],
  };

  // Convert buffer to stream
  const media = {
    mimeType: mimeType,
    body: Readable.from(fileBuffer),
  };

  const file = await drive.files.create({
    requestBody: fileMetadata,
    media: media,
    fields: "id",
  });

  const fileId = file.data.id!;

  // Make it publicly readable
  await drive.permissions.create({
    fileId: fileId,
    requestBody: {
      role: "reader",
      type: "anyone",
    },
  });

  // Return the public download URL (lh3.googleusercontent.com is better for images, but uc?export=view is standard)
  // We'll use the uc link which is widely supported for embedded images.
  return `https://drive.google.com/uc?export=view&id=${fileId}`;
};

/**
 * Deletes a file from Google Drive using its ID.
 */
export const deleteFileFromDrive = async (fileId: string) => {
  try {
    const drive = getDriveClient();
    await drive.files.delete({ fileId });
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error(`Failed to delete Drive file ${fileId}:`, err.message);
    }
  }
};

/**
 * Helper to extract File ID from a public Google Drive URL
 */
export const extractFileIdFromUrl = (url: string) => {
  if (!url) return null;
  const match = url.match(/id=([^&]+)/);
  if (match && match[1]) {
    return match[1];
  }
  return null;
};
