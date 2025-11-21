
import React, { useEffect, useState } from "react";

const Search = () => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  return (
    <div className="search relative w-full md:max-w-[480px] ">
      <div className="search-input-wrapper bg-white flex h-[52px] flex-1 items-center gap-3 rounded-full px-4 shadow ">
        <img
          src="/assets/icons/search.svg"
          alt="Search"
          width={24}
          height={24}
        />
        <input
          value={query}
          placeholder="Search..."
          className="search-input body-2 outline-none border-none placeholder:body-1 w-full  p-0 shadow-none placeholder:text-light-200"
          onChange={(e) => setQuery(e.target.value)}
        />

        {/* {open && (
          <ul className="search-result  absolute left-0 top-16 z-50 flex w-full flex-col gap-3 rounded-[20px] bg-white p-4">
            {results.length > 0 ? (
              results.map((file) => (
                <li
                  className="flex items-center justify-between"
                  key={file.$id}
                  onClick={() => handleClickItem(file)}
                >
                  <div className="flex cursor-pointer items-center gap-4">
                    <Thumbnail
                      type={file.type}
                      extension={file.extension}
                      url={file.url}
                      className="size-9 min-w-9"
                    />
                    <p className="subtitle-2 line-clamp-1 text-light-100">
                      {file.name}
                    </p>
                  </div>

                  <FormattedDateTime
                    date={file.$createdAt}
                    className="caption line-clamp-1 text-light-200"
                  />
                </li>
              ))
            ) : (
              <p className="empty-result">No files found</p>
            )}
          </ul>
        )} */}
      </div>
    </div>
  );
};

export default Search;
