import { Injectable } from '@angular/core';
import axiosClient from '../http/axios-client';
import { ApiResponse } from '../models/api-response';

export interface FileUploadResponse {
  id: string;
  fileName: string;
  originalFileName: string;
  contentType: string;
  fileSize: number;
  ownerId?: string;
  uploadedBy?: string;
  entityType?: string;
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class FileService {
  private basePath = '/files'; // Relative path for axiosClient

  /**
   * Upload a single file
   * @param file The file to upload
   * @param module Module name (e.g., 'images', 'documents', 'attachments')
   * @returns Promise with upload response containing file ID
   */
  upload(
    file: File,
    module: string = 'images',
  ): Promise<ApiResponse<FileUploadResponse>> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('module', module);

    return axiosClient
      .post<ApiResponse<FileUploadResponse>>(
        `${this.basePath}/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      )
      .then((res) => res.data);
  }

  /**
   * Upload multiple files
   * @param files Array of files to upload
   * @param module Module name (e.g., 'images', 'documents')
   * @returns Promise with array of upload responses
   */
  uploadMultiple(
    files: File[],
    module: string = 'images',
  ): Promise<FileUploadResponse[]> {
    return Promise.all(
      files.map((file) => this.upload(file, module).then((res) => res.data)),
    );
  }

  /**
   * Delete a file by ID
   * @param fileId The file ID to delete
   */
  delete(fileId: string): Promise<void> {
    return axiosClient.delete(`${this.basePath}/${fileId}`).then(() => {});
  }

  /**
   * Load file as blob with authentication (for URLs returned by server)
   * Server returns full URL, but we need to strip baseURL since axiosClient adds it
   * @param fullUrl The full file URL from server
   * @returns Promise with blob URL
   */
  async loadAsBlob(fullUrl: string): Promise<string> {
    const relativePath = this.toDownloadPath(fullUrl);
    const response = await axiosClient.get(relativePath, {
      responseType: 'blob',
    });
    const blob = new Blob([response.data], {
      type: String(response.headers['content-type'] ?? ''),
    });
    return URL.createObjectURL(blob);
  }

  toDownloadPath(fileUrlOrPath: string): string {
    const withoutApiBase = fileUrlOrPath.replace(
      /^https?:\/\/[^/]+\/api\/v1/,
      '',
    );
    if (withoutApiBase.startsWith('/files/')) {
      return withoutApiBase;
    }
    if (withoutApiBase.startsWith('files/')) {
      return `/${withoutApiBase}`;
    }
    const cleanPath = withoutApiBase.replace(/^\/+/, '');
    return `/files/download/${cleanPath}`;
  }
}
