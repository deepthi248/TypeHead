type props = {
  searchValue: string;
  setSearchValue: (search: string) => void;
};
export const SearchBar = ({ searchValue, setSearchValue }: props) => {
  return (
    <div className="searchbar">
      <input
        type="text"
        className="search_bar"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        placeholder="Search songs, artists, albums..."
      />
    </div>
  );
};
