type SearchBarProps = {
     city : string;
     onCityChange : (value : string) => void;
     onSearch: () => void;
     loading: boolean;
};

export default function SearchBar(
    {
        city, 
        onCityChange, 
        onSearch,
        loading
    } : SearchBarProps)
{
     
    return (
     <div className="search-bar">
         <input
           type="text"
           value={city}
           onChange={(e) =>  onCityChange(e.target.value)  }
           placeholder="Enter city"
           disabled={loading}
         />

         <button onClick={onSearch} disabled={loading}> {loading ? "Loading ..." : "Add"}</button>
         
     </div>
      


    );
}