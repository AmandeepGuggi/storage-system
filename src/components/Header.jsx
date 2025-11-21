import Search from "./Search";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const Header = ({  directoryName,
  onCreateFolderClick,
  onUploadFilesClick,
  fileInputRef,
  handleFileSelect,
  disabled = false, }) => {
      // Use a constant for the API base URL
  const BASE_URL = "http://localhost:4000";

      const [showUserMenu, setShowUserMenu] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
 
  const userMenuRef = useRef(null);
  const navigate = useNavigate();

   // -------------------------------------------
  // 1. Fetch user info from /user on mount
  // -------------------------------------------
  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await fetch(`${BASE_URL}/user`, {
          credentials: "include",
        });
        if (response.ok) {
          const data = await response.json();
          // Set user info if logged in
          setLoggedIn(true);
        } else if (response.status === 401) {
          // User not logged in
          navigate("/signIn");
        } else {
          // Handle other error statuses if needed
          console.error("Error fetching user info:", response.status);
        }
      } catch (err) {
        console.error("Error fetching user info:", err);
      }
    }
    fetchUser();
  }, [BASE_URL]);



  // -------------------------------------------
  // 3. Logout handler
  // -------------------------------------------
  const handleLogout = async () => {
    try {
      const response = await fetch(`${BASE_URL}/user/logout`, {
        method: "POST",
        credentials: "include",
      });
      if (response.ok) {
        console.log("Logged out successfully");
        // Optionally reset local state
        setLoggedIn(false);
        navigate("/signIn");
      } else {
        console.error("Logout failed");
      }
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setShowUserMenu(false);
    }
  };

  // -------------------------------------------
  // 4. Close menu on outside click
  // -------------------------------------------
  useEffect(() => {
    function handleDocumentClick(e) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setShowUserMenu(false);
      }
    }
    document.addEventListener("mousedown", handleDocumentClick);
    return () => {
      document.removeEventListener("mousedown", handleDocumentClick);
    };
  }, []);

  return (
    <header className="header hidden items-center justify-between gap-5 p-5 sm:flex lg:py-7 xl:gap-10 ">
      <Search />
      <div className="header-wrapper flex flex-center items-center min-w-fit gap-4 ">
        {/* <FileUploader ownerId={userId} accountId={accountId} /> */}
        <button 
          onClick={onUploadFilesClick}
          disabled={disabled}
          className="cursor-pointer bg-brand py-3 px-4 rounded-full flex gap-3">
          <img
          src="/assets/icons/upload.svg"
          alt="upload"
          width={24}
          height={24}
        />{" "}
        <p>Upload</p>
        </button>
        <button 
        className="cursor-pointer  bg-brand py-3 px-4 rounded-full flex gap-3"
         title="Create Folder"
          onClick={onCreateFolderClick}
          disabled={disabled}
          >
          <img
          src="/assets/icons/folder.svg"
          alt="create folder"
          width={24}
          height={24}
        />{" "}
      
        <p>Folder</p>
        </button>
          {/* Hidden file input */}
        <input
          ref={fileInputRef}
          id="file-upload"
          type="file"
          style={{ display: "none" }}
          multiple
          onChange={handleFileSelect}
        />
        <form
         
        >
          <button
             onClick={handleLogout} type="submit" className="sign-out-button flex items-center px-3 py-4 rounded-md cursor-pointer hover:bg-black/20">
            <img
              src="/assets/icons/logout.svg"
              alt="logo"
              width={24}
              height={24}
              title="logout"
              className="w-6 cursor-pointer"
            />
            <p className="text-brand hidden lg:flex">Logout</p>
          </button>
        </form>
      </div>
    </header>
  );
};
export default Header;
