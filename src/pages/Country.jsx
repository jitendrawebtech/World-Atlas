import { useEffect, useState, useTransition } from "react"
import { getCountryData } from "../../public/api/postApi";
import CountryCard from "../components/ui/CountryCard";
import SearchFilter from "../components/ui/SearchFilter";

const Country = () => {

  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);

  const [search, setSearch] = useState();
  const [filter, setFilter] = useState("all");


  useEffect(() => {
    startTransition(async () => {
      const res = await getCountryData();
      setCountries(res.data);
    })
  }, []);




  const filterCountries = countries.filter((country) => {
    const matchSearch = search
      ? country.name.common.toLowerCase().includes(search.toLowerCase())
      : country;

    const matchRegion = filter === "all"
      ? country
      : country.region === filter;

    // console.log((`Search: ${matchSearch}`) && (`Region: ${matchRegion}`));

    return matchSearch && matchRegion;
  });
  // console.log(search, filter);


  return (
    <section>
      <div className="container">

        <SearchFilter search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} countries={countries} setCountries={setCountries} />

        {isPending && <div className="loader mx-auto"></div>}

        {
          filterCountries &&
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 py-16">

            {
              filterCountries.map((country, index) => (
                <CountryCard country={country} key={index} />
              ))
            }

          </ul>
        }

      </div>
    </section>
  )
}

export default Country
