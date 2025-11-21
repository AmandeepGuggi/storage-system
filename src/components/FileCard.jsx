import {
  FaFolder,
  FaFilePdf,
  FaFileImage,
  FaFileVideo,
  FaFileArchive,
  FaFileCode,
  FaFileAlt,
} from "react-icons/fa";
import { BsThreeDotsVertical } from "react-icons/bs";
import ContextMenu from "./ContextMenu";

function FileCard({
  item,
  handleRowClick,
  activeContextMenu,
  contextMenuPos,
  handleContextMenu,
  // getFileIcon,
  isUploading,
  uploadProgress,
  handleCancelUpload,
  handleDeleteFile,
  handleDeleteDirectory,
  openRenameModal,
  BASE_URL,
}) {


  const getFileIcon = (filename) => {
    const ext = filename.split(".").pop().toLowerCase();
    console.log("type is", ext)
    switch (ext) {
      // Document
      case "pdf":
        return "/assets/icons/file-pdf.svg";
      case "doc":
        return "/assets/icons/file-doc.svg";
      case "docx":
        return "/assets/icons/file-docx.svg";
      case "csv":
        return "/assets/icons/file-csv.svg";
      case "txt":
        return "/assets/icons/file-txt.svg";
      case "xls":
      case "xlsx":
        return "/assets/icons/file-document.svg";
      // Image
      case "svg":
      case "png":
      case "jpg":
      case "jpeg":
      case "gif":
        return "/assets/icons/file-image.svg";
      // // Video
      case "mkv":
      case "mov":
      case "avi":
      case "wmv":
      case "mp4":
      case "flv":
      case "webm":
      case "m4v":
      case "3gp":
        return "/assets/icons/file-video.svg";
      // // Audio
      case "mp3":
      case "mpeg":
      case "wav":
      case "aac":
      case "flac":
      case "ogg":
      case "wma":
      case "m4a":
      case "aiff":
      case "alac":
        return "/assets/icons/file-audio.svg";

      default:
        switch (ext) {
          case "image":
            return "/assets/icons/file-image.svg";
          case "document":
            return "/assets/icons/file-document.svg";
          case "video":
            return "/assets/icons/file-video.svg";
          case "audio":
            return "/assets/icons/file-audio.svg";
          default:
            return "/assets/icons/file-other.svg";
        }
    }
  };

  const isUploadingItem = item.id.startsWith("temp-");


  return (
    <>
      <div onContextMenu={(e) => handleContextMenu(e, item.id)}>

      </div>
      <div className="cursor-pointer mr-6 mb-6 p-4 flex flex-col gap-4 bg-white max-w-60 min-w-50 w-60 rounded-lg list-ite  hoverable-ro "
        onClick={() => !(activeContextMenu || isUploading) ? handleRowClick(item.isDirectory ? "directory" : "file", item.id) : null } onContextMenu={(e) => handleContextMenu(e, item.id)} >
        <div className=" flex items-center justify-between mb-4">
            
             
                <img className="w-16 h-16 bg-pink-200 rounded-full p-2" src={getFileIcon(item.name)} alt="file icon"  />
            
                 <div
            className=" h-full context-menu-triggr flex flex-col justify-between items-end "
            onClick={(e) => handleContextMenu(e, item.id)}
          >
            <BsThreeDotsVertical className="h-2xl" /> 
            <span className="text-[14px] text-black/80">15.0 MB</span>
          </div>
              
      
            
            

          {/* Three dots for context menu */}
         
        </div>
       <div className="flex flex-col gap-1">
         <span className="font-bold text-black/70 text-sm text-wrap overflow-x-hidden truncate">{item.name}</span>
        <span className=" text-black/70 text-sm">7:48am, 11 May</span>
        <span className=" font-bold text-black/30 text-sm">by: Amandeep</span>
       </div>
        {/* PROGRESS BAR: shown if an item is in queue or actively uploading */}
        {isUploadingItem && (
          <div className="progress-container">
            <span className="progress-value">{Math.floor(uploadProgress)}%</span>
            <div
              className="progress-bar"
              style={{
                width: `${uploadProgress}%`,
                backgroundColor: uploadProgress === 100 ? "#039203" : "#007bff",
              }}
            ></div>
          </div>
        )}
        {/* Context menu, if active */}
        {activeContextMenu === item.id && (
          <ContextMenu
            item={item}
            contextMenuPos={contextMenuPos}
            isUploadingItem={isUploadingItem}
            handleCancelUpload={handleCancelUpload}
            handleDeleteFile={handleDeleteFile}
            handleDeleteDirectory={handleDeleteDirectory}
            openRenameModal={openRenameModal}
            BASE_URL={BASE_URL}
          />
        )}
      </div>
    </>
  );
}

export default FileCard;
