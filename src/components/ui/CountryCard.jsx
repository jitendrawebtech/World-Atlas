import Button from "./Button";
const CountryCard = ({ country }) => {
  const { flags, name, capital, population, region } = country;
  return (
    <li className="border border-gray-600 rounded-2xl p-4 bg-linear-to-br from-black to-gray-700">
      <img className="w-full h-34 rounded-xl" src={flags.svg} alt={flags.alt} />
      <h2 className="text-xl font-bold mt-4">{name.common.length > 20 ? `${name.common.slice(0, 20)}...` : name.common}</h2>
      <p><b className="text-gray-400">Population : </b>{population}</p>
      <p><b className="text-gray-400">Region : </b>{region}</p>
      <p><b className="text-gray-400">Capital : </b>{capital[0]}</p>
      <Button goto={`/country/${name.common}`} text="Read More" />
    </li>
  )
}

export default CountryCard
