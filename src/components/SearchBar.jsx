function SearchBar({searchTerm,onSearch}){
    return (
         <div className="search-container">
            <input type ="text"
            placeholder="Search by student name or course"
            value={searchTerm}
            onChange={(e)=>onSearch(e.target.value)}
            />
        </div>
    )

}
export default SearchBar;