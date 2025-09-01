"use client"
import React, { useRef, useState } from 'react';
import styles from './FileUploader.module.css'; 
import axios from 'axios';

const FileUploader: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    // console.log("in the handle change")
    const file = event.target.files?.[0] || null;
    setSelectedFile(file);
    if (file) {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })
      if(!response.ok) throw new Error(await response.text())
    }else {
      console.log("no file selected");
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={`${styles.fileUploader} p-3 `} onClick={handleClick}>
      <input
        name='fileImage'
        type="file"
        ref={fileInputRef}
        className="d-none"
        onChange={handleFileChange}
      />
      <div className="text-center">
        {selectedFile ? selectedFile.name : <><span>Add file</span> or drop files here</>  }
      </div>
    </div>
  );
};

export default FileUploader;
