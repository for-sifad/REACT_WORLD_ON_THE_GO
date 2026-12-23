import { use, useState } from "react";
import Country from "../Country/Country";
import './Countries.css';

const Countries = ({ countriesPromise }) => {
    const countriesData = use(countriesPromise);
    const countries = countriesData;

    const [visitedCountries, setVisitedCountries] = useState([]);

    const handleVisitedCountries = (country) => {
        const totalVisitedCountries = [...visitedCountries, country];
        setVisitedCountries(totalVisitedCountries);
    }

    return (
        <div>
            <h2>Countries: {countries.length}</h2>
            <h2>Tota Visited: {visitedCountries.length}</h2>
            {
                visitedCountries.map(visitedCountry => <h4 key={visitedCountry.cca3.cca3}>{visitedCountry.name.common}</h4>)
            }

            <div className="images">
                {
                visitedCountries.map((visitedCountry, index) => <img key={index} src={visitedCountry.flags.flags.png} alt={visitedCountry.flags.flags.alt}></img>)

                }
            </div>
            <div id="countries">
                {
                    countries.map(country => <Country key={country.cca3.cca3} handleVisitedCountries={handleVisitedCountries} country={country}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;