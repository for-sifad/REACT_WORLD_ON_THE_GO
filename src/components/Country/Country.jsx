import { useState } from 'react';
import './Country.css'

const Country = ({ country, handleVisitedCountries }) => {
    const [visited, setVisited] = useState(false)

    const handleVisited = () => {
        setVisited(!visited);
        handleVisitedCountries(country);
    }

    return (
        <div className={`country ${visited ? 'country-visited' : ''}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h4>Name: {country.name.common}</h4>
            <h4>Population: {country.population.population}</h4>
            <h4>Area: {country.area.area} {country.area.area > 300000 ? 'Big Country' : 'Small Country'}</h4>
            <button onClick={handleVisited}>{visited ? 'visited' : 'Not Visited'}</button>
        </div>
    );
};

export default Country;