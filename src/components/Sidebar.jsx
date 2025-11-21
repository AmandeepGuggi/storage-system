// // "use client";

// import { Link } from "react-router-dom";
// import { navItems } from "../constants";
// import { useState } from "react";
// // import { usePathname } from "next/navigation";
// // import { cn } from "@/lib/utils";



// const Sidebar = ({ fullName, avatar, email }) => {
//   // const pathname = usePathname();
//   const [active, setIsActive] = useState(false)
//   const [toggleSidebar, setToggleSidebar] = useState(false)

//   return (
//     <aside className="sidebar remove-scrollbar hidden h-screen w-[90px] flex-col overflow-auto px-5 py-7 sm:flex lg:w-[280px] xl:w-[325px] ">
//       <Link href="/">

//         <img
//           src="/assets/icons/logo-full-brand.svg"
//           alt="logo"
//           width={160}
//           height={50}
//           className="hidden h-auto lg:block"
//         />

//         <img
//           src="/assets/icons/logo-brand.svg"
//           alt="logo"
//           width={52}
//           height={52}
//           className="lg:hidden"
//         />
//       </Link>

//       <nav className="sidebar-nav mt-9 flex-1 gap-1 text-white ">
//         <ul className="flex flex-1 flex-col gap-6">
//           {navItems.map(({ url, name, icon }) => (
//             <Link key={name} href={url} className="lg:w-full">
//               <li
//                className={` items-center justify-center 
//                flex  gap-4 rounded-xl lg:w-full lg:justify-start h5 lg:px-[30px] h-[52px] lg:rounded-full 
//   ${active ? "bg-brand text-white shadow-drop-2" : "text-black"}`}

//               >
//                 <img
//                   src={icon}
//                   alt={name}
//                   width={24}
//                   height={24}
//                   className={` ${active? "invert-0 opacity-100": "w-6 filter invert opacity-25 "} `}
//                 />
//                 <p className="hidden lg:block">{name}</p>
//               </li>
//             </Link>
//           ))}
//         </ul>
//       </nav>

//       <img
//         src="/assets/images/files-2.png"
//         alt="logo"
//         width={506}
//         height={418}
//         className="w-full mt-10"
//       />

//       <div className="sidebar-user-info bg-[#fff1f2]  mt-4 flex items-center justify-center gap-2 rounded-full  p-1 text-light-100 lg:justify-start lg:p-3 ">
//         <img
//           src={avatar}
//           alt="Avatar"
//           width={44}
//           height={44}
//           className="sidebar-user-avatar aspect-square w-10 rounded-full object-cover "
//         />
//         <div className="hidden lg:block">
//           <p className="text-[14px] leading-5 font-semibold uppercase ">{fullName}</p>
//           <p className="caption text-[12px] text-gray-400 leading-4 font-normal">{email}</p>
//         </div>
//       </div>
//     </aside>
//   );
// };
// export default Sidebar;

import { Link } from "react-router-dom";
import { navItems } from "../constants";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFolderPlus,
  FaUpload,
  FaUser,
  FaSignOutAlt,
  FaSignInAlt,
} from "react-icons/fa";

const Sidebar = ({ fullName, avatar, email, disabled = false }) => {
  // Track which nav item is active
  const [activeItem, setActiveItem] = useState(null);

   const BASE_URL = "http://localhost:4000";

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [userName, setUserName] = useState("Guest User");
  const [userEmail, setUserEmail] = useState("guest@example.com");
  const userMenuRef = useRef(null);
  const navigate = useNavigate();

    const handleUserIconClick = () => {
    setShowUserMenu((prev) => !prev);
  };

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
          setUserName(data.name);
          setUserEmail(data.email);
          setLoggedIn(true);
        } else if (response.status === 401) {
          // User not logged in
          setUserName("Guest User");
          setUserEmail("guest@example.com");
          setLoggedIn(false);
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
    <aside className="sidebar remove-scrollbar hidden h-screen w-20 flex-col overflow-auto px-5 py-7 sm:flex lg:w-[280px] xl:w-[325px] ">
      <Link to="/">
        <img
          src="/assets/icons/logo-full-brand.svg"
          alt="logo"
          width={160}
          height={50}
          className="hidden h-auto lg:block"
        />

        <img
          src="/assets/icons/logo-brand.svg"
          alt="logo"
          width={52}
          height={52}
          className="lg:hidden"
        />
      </Link>

      <nav className="sidebar-nav mt-9 flex-1 gap-1 text-white ">
        <ul className="flex flex-1 flex-col gap-6">
          {navItems.map(({ url, name, icon }) => (
            <li
              key={name}
              onClick={() => setActiveItem(url)}
              className={`flex items-center justify-center sm:gap-4 lg:gap-4 rounded-xl 
              lg:w-full lg:justify-start h5 lg:px-[30px] h-[52px] lg:rounded-full cursor-pointer
              ${activeItem === url ? "bg-brand text-white shadow-drop-2" : "text-black"}`}
            >
              <Link to={url} className="flex items-center gap-4 w-full">
                <img
                  src={icon}
                  alt={name}
                  width={24}
                  height={24}
                  className={activeItem === url 
                    ? "invert-0 opacity-100 mx-auto lg:mx-0 " 
                    : "w-6 filter invert opacity-25 mx-auto lg:mx-0 "
                  }
                />
                <p className="hidden lg:block">{name}</p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <img
        src="/assets/images/files-2.png"
        alt="logo"
        width={506}
        height={418}
        className="w-full mt-10"
      />

      <div className=" user-menu-container sidebar-user-info bg-[#fff1f2] mt-4 flex items-center justify-center gap-2 rounded-full p-1 text-light-100 lg:justify-start lg:p-3">
        <img
         title="User Menu"
         onClick={handleUserIconClick}
         disabled={disabled}
          src={avatar}
          alt="Avatar"
          width={44}
          height={44}
          className="sidebar-user-avatar aspect-square w-10 rounded-full object-cover"
        />
        <div className="hidden lg:block">
          <p className="text-[14px] leading-5 font-semibold uppercase">{userName}</p>
          <p className="caption text-[12px] text-gray-400 leading-4 font-normal">{userEmail}</p>
        </div>

       
      </div>

    </aside>
  );
};

export default Sidebar;
