import { useEffect, useState, useTransition } from 'react';
import { useParams } from 'react-router-dom'
import { getIndivisualCountry } from '../../public/api/postApi';
import Button from '../components/ui/Button';


const CountryDetails = () => {

  const params = useParams();

  const [isPending, startTransition] = useTransition();
  const [country, setCountry] = useState();

  useEffect(() => {
    startTransition(async () => {
      const res = await getIndivisualCountry(params.id);
      if (res.status === 200) {
        console.log(res.data[0]);
        setCountry(res.data[0]);
      }
    })
  }, [])

  return (

    <>
      {isPending && <div className="loader mx-auto"></div>}
      {
        country &&
        <section>
          <div className="container">
            <div className="grid md:grid-cols-2 p-14 my-10 bg-linear-to-br from-black to-gray-700 rounded-2xl border border-gray-700 items-center">
              <div>
                <img className='w-3/4' src={country.flags.svg} alt={country.flags.alt} />
              </div>
              <div>
                <h1 className='text-2xl font-bold'>{country.name.common}</h1>
                <p><b className="text-gray-400">Official Name : </b>{country.name.official}</p>

                <p><b className="text-gray-400">Capital : </b>{country.capital[0]}</p>
                <p><b className="text-gray-400">Top Level Domain : </b>{country.tld[0]}</p>
                <p><b className="text-gray-400">Currencies : </b>
                  {
                    Object.keys(country.currencies).map((key) => (
                      country.currencies[key].name
                    )).join(', ')
                  }
                </p>
                <p><b className="text-gray-400">Native Names : </b>
                  {
                    Object.keys((country.name.nativeName)).map((key) => (
                      country.name.nativeName[key].common
                    )).join(', ')
                  }
                </p>

                <Button goto={'/country'} text="Go Back" />

              </div>
            </div>
          </div>
        </section>
      }
    </>

  )
}

export default CountryDetails
