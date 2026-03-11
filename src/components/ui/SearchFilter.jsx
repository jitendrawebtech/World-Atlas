import ButtonClick from "./ButtonClick"

const SearchFilter = ({ search, setSearch, filter, setFilter, countries, setCountries }) => {

  const sortCountries = (value) => {
    const sortValue = [...countries].sort((a, b) => {
      return value === "Asc" ?
        a.name.common.localeCompare(b.name.common)
        : b.name.common.localeCompare(a.name.common);
    });
    setCountries(sortValue);
  };

  return (
    <div className="grid grid-cols-4 pt-16 justify-items-center">
      <div>
        <input className="border border-gray-600 focus:border-sky-500 outline focus:outline-sky-500 p-2 text-sm rounded-xl" type="search" onChange={(e) => setSearch(e.target.value)} placeholder="Search" />
      </div>
      <div>
        <ButtonClick text="Asc" onclick={() => sortCountries('Asc')} />
      </div>
      <div>
        <ButtonClick text="Desc" onclick={() => sortCountries('Desc')} />
      </div>
      <div>
        <select className="border border-gray-600 focus:border-sky-500 outline focus:outline-sky-500 p-2 text-sm rounded-xl" onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>
    </div>
  )
}

export default SearchFilter
