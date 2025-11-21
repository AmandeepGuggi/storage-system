import React from 'react'
import RenameModal from '../components/RenameModal'
import CreateDirectoryModal from '../components/CreateDirectoryModal'

import { useEffect, useState, useRef } from "react";
import DirectoryList from "../components/DirectoryList";
import { useNavigate } from 'react-router-dom';

const Workspace = ({showCreateDirModal,showRenameModal, setShowCreateDirModal,setShowRenameModal, handleRowClick, activeContextMenu, contextMenuPos, openRenameModal,
         handleContextMenu, getFileIcon, isUploading, progressMap, handleCancelUpload, handleDeleteFile,
          handleDeleteDirectory, errorMessage,directoryName , newDirname, 
          setNewDirname, handleCreateDirectory, combinedItems}) => {
  
    const BASE_URL = "http://localhost:4000";

    async function handleFetchErrors(response) {
    if (!response.ok) {
      let errMsg = `Request failed with status ${response.status}`;
      try {
        const data = await response.json();
        if (data.error) errMsg = data.error;
      } catch (_) {
        // If JSON parsing fails, default errMsg stays
      }
      throw new Error(errMsg);
    }
    return response;
  }
  return (
    <workspace className="">
         <div className="main-content overflow-y-auto h-screen bg-gray-300 rounded ">
         
          
             <div className="directory-view">
      {errorMessage &&
        errorMessage !==
          "Directory not found or you do not have access to it!" && (
          <div className="error-message">{errorMessage}</div>
        )}


      {directoryName ?  <h1 className='pt-4 text-2xl text-gray-800'>My drive : <span className='bg-white px-3 py-2 rounded-sm'>{directoryName}</span> </h1> : <h1 className='pt-4 text-2xl text-gray-800'>Welcome to drive</h1> }
     
     

      {/* Create Directory Modal */}
      {showCreateDirModal && (
        <CreateDirectoryModal
          newDirname={newDirname}
          setNewDirname={setNewDirname}
          onClose={() => setShowCreateDirModal(false)}
          onCreateDirectory={handleCreateDirectory}
        />
      )}

      {/* Rename Modal */}
      {showRenameModal && (
        <RenameModal
          renameType={renameType}
          renameValue={renameValue}
          setRenameValue={setRenameValue}
          onClose={() => setShowRenameModal(false)}
          onRenameSubmit={handleRenameSubmit}
        />
      )}

      {combinedItems.length === 0 ? (
        // Check if the error is specifically the "no access" error
        errorMessage ===
        "Directory not found or you do not have access to it!" ? (
          <p className="no-data-message">
            Directory not found or you do not have access to it!
          </p>
        ) : (
          <p className="no-data-message">
            This folder is empty. Upload files or create a folder to see some
            data.
          </p>
        )
      ) : (
       <div>
         <DirectoryList 
          items={combinedItems}
          handleRowClick={handleRowClick}
          activeContextMenu={activeContextMenu}
          contextMenuPos={contextMenuPos}
          handleContextMenu={handleContextMenu}
          getFileIcon={getFileIcon}
          isUploading={isUploading}
          progressMap={progressMap}
          handleCancelUpload={handleCancelUpload}
          handleDeleteFile={handleDeleteFile}
          handleDeleteDirectory={handleDeleteDirectory}
          openRenameModal={openRenameModal}
          BASE_URL={BASE_URL}
        />
       
       </div>
      )}
    </div>
        </div>
    </workspace>
  )
}

export default Workspace