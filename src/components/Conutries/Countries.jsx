import { use } from "react";

const Countries = ({countriesPromise}) => {
    const countriesData = use(countriesPromise);
    const countries = countriesData;
    
    return (
        <div>
            <h2>Countries: {countries.length}</h2>
        </div>
    );
};

export default Countries;