import { useEffect, useState } from "react"

const Card1 = () => {
  const [countriesData, setCountriesData] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {

    try {
      const response = await fetch('/api/app.json');

      if (!response.ok) {
        throw new Error(`Status is ${response.status}`);
      }

      const countriesObj = await response.json();

      setCountriesData(countriesObj);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }

  };


  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className='grid grid-cols-4 gap-6'>
      {
        countriesData?.map((country, i) => (
          <div key={country.id} className='border rounded-xl p-6 bg-linear-to-br from-gray-700 to-black'>
            <h2 className="text-xl font-bold">{country.name}</h2>
            <p><b className="text-gray-400 font-semibold">Capital : </b>{country.capital}</p>
            <p><b className="text-gray-400 font-semibold">Population : </b>{country.population}</p>
            <p><b className="text-gray-400 font-semibold">Interesting Fact : </b>{country.description}</p>
          </div>
        ))
      }
    </div>
  )
};

export default Card1
