import DirectoryItem from "./DirectoryItem";
import FileCard from "./FileCard";
import FolderCard from "./FolderCard";

function DirectoryList({
  items,
  handleRowClick,
  activeContextMenu,
  contextMenuPos,
  handleContextMenu,
  getFileIcon,
  isUploading,
  progressMap,
  handleCancelUpload,
  handleDeleteFile,
  handleDeleteDirectory,
  openRenameModal,
  BASE_URL,
}) {

  const folders = items.filter(i => i.isDirectory === true);
const files = items.filter(i => i.isDirectory !== true);


  return (
    <div className="directory-list p-4">
      
    <div className="flex flex-wrap  ">
        {folders.map((item) => {
        const uploadProgress = progressMap[item.id] || 0;

        return (
          <>
      <FolderCard
            key={item.id}
            item={item}
            handleRowClick={handleRowClick}
            activeContextMenu={activeContextMenu}
            contextMenuPos={contextMenuPos}
            handleContextMenu={handleContextMenu}
            getFileIcon={getFileIcon}
            isUploading={isUploading}
            uploadProgress={uploadProgress}
            handleCancelUpload={handleCancelUpload}
            handleDeleteFile={handleDeleteFile}
            handleDeleteDirectory={handleDeleteDirectory}
            openRenameModal={openRenameModal}
            BASE_URL={BASE_URL}
          />
          
           
          </>
        );
      })}
    </div>

     <div className="flex flex-wrap ">
       {files.map((item) => {
        const uploadProgress = progressMap[item.id] || 0;
        return (
          <>
      <FileCard
            key={item.id}
            item={item}
            handleRowClick={handleRowClick}
            activeContextMenu={activeContextMenu}
            contextMenuPos={contextMenuPos}
            handleContextMenu={handleContextMenu}
            getFileIcon={getFileIcon}
            isUploading={isUploading}
            uploadProgress={uploadProgress}
            handleCancelUpload={handleCancelUpload}
            handleDeleteFile={handleDeleteFile}
            handleDeleteDirectory={handleDeleteDirectory}
            openRenameModal={openRenameModal}
            BASE_URL={BASE_URL}
          />
          </>
        );
      })}
     </div>

    </div>
  );
}

export default DirectoryList;
