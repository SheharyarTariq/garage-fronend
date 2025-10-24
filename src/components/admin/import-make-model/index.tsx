'use client';
import React, { useState, useRef } from 'react';
import Button from '@/components/common/user/button';
import Spinner from '@/components/common/user/spinner';
import apiCall from '@/lib/utils/api-call';
import { routes } from '@/lib/utils/routes';
import toast from 'react-hot-toast';
import { Upload } from 'lucide-react';

export default function ImportVehicleData() {
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
      'application/vnd.ms-excel', // .xls
      'text/csv' // .csv
    ];

    if (!validTypes.includes(file.type)) {
      toast.error('Please upload a valid Excel (.xlsx, .xls) or CSV file');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB');
      return;
    }

    setSelectedFile(file);
    toast.success(`File selected: ${file.name}`);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error('Please select a file first');
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append('file', selectedFile);

      const response = await apiCall({
        path: routes.api.auth.uploadCSV,
        method: 'POST',
        data: formData,
        isProtected: true,
      });

      if (response.status === 200 || response.status === 201) {
        toast.success('File uploaded and processed successfully!');
        setSelectedFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    } catch (error: unknown) {
      console.error('Upload error:', error);
      toast.error('Failed to upload file. Please check the file format and try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="flex flex-col gap-6 bg-white p-6 rounded-lg">
        <div>
          <h2 className="text-CharcoalBlue font-semibold text-2xl">
            Import Vehicle Make & Model Data
          </h2>
          <p className="text-gray-600 mt-2">
            Select and upload your Excel or CSV file to import vehicle data.
          </p>
        </div>

        {/* Upload Section */}
        <div className="flex flex-col gap-3">
          
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileSelect}
            className="hidden"
          />

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 text-white w-fit"
            >
              <Upload className="w-5 h-5" />
              Select File
            </Button>

            {selectedFile && (
              <Button
                onClick={handleUpload}
                disabled={uploading}
                className="flex items-center gap-2 text-white w-fit"
              >
                <Upload className="w-5 h-5" />
                {uploading ? 'Uploading...' : 'Upload & Import'}
                {uploading && <Spinner />}
              </Button>
            )}
          </div>

          {selectedFile && (
            <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <span className="text-sm text-gray-700">
                Selected: <span className="font-semibold">{selectedFile.name}</span>
              </span>
              <button
                onClick={() => {
                  setSelectedFile(null);
                  if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                  }
                }}
                className="ml-auto text-red-500 hover:text-red-700"
              >
                ✕
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
