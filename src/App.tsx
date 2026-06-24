import { useEffect, useRef, useState } from "react";
import "./App.css";
import { SearchBar } from "./SearchBar/SearchBar";
import type { result, status } from "./types";
import { DisplaySongs } from "./DisplaySongs";

function App() {
  const [search_value, setSearchValue] = useState<string>("");
  const [status, setStatus] = useState<status>("empty");
  const [searchResults, setSearchResults] = useState<result[]>([]);
  const timeRef = useRef<number | null>(null);

  const fetchData = async (search_value: string) => {
    console.log(search_value);
    setSearchResults([]);
    const searchValue = search_value.trim().replace(/\s+/g, "+") ;
    const response = await fetch(
      `https://itunes.apple.com/search?term=${searchValue}&limit=10&entity=song`,
    );
    // console.log(response);
    if (response.ok) {
      setStatus("success");
      const data = await response.json();
      setSearchResults(data.results);
    }
  };
  useEffect(() => {
    clearInterval(timeRef.current);
    if (!search_value) setStatus("idle");
    else {
      const interval = setTimeout(() => {
        setStatus("searching");
        fetchData(search_value);
      }, 500);
      timeRef.current = interval;
    }

    return () => clearInterval(timeRef.current);
  }, [search_value]);
  return (
    <div className="app">
       <div className="search_card">  
      <SearchBar searchValue={search_value} setSearchValue={setSearchValue} />
      <DisplaySongs searchResults={searchResults} status={status} search_value={search_value} />
      </div>
    </div>
  );
}

export default App;
