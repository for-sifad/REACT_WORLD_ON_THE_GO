import './Country.css'

const Country = ({country}) => {
    return (
        <div className='country'>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h4>Name: {country.name.common}</h4>
            <h4>Population: {country.population.population}</h4>
            <button>Visisted</button>
        </div>
    );
};

export default Country;