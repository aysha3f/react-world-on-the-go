import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './countries.css'

const Countries = ({countriesPromise}) => {
  const [VisitedCountries, setVisitedCountries] = useState([]);
  const [visitedFlags, setVisitedFlags] = useState([]);
  
    const countries = use(countriesPromise);

const handleVisitedFlag = (flag) => {
    const newVisitedFlags = [...visitedFlags, flag];
    setVisitedFlags(newVisitedFlags);
}


   const handleVisitedCountries = (country) => {
    console.log('country visited clicked to be added', country);
    const newVisitedCountries = [...VisitedCountries, country];
    setVisitedCountries(newVisitedCountries);
   }
   
    return (
        <div>
            <h1>You & Me My Traveling Countries: {countries.length}</h1>
            <h3>Traveled so far: {VisitedCountries.length}</h3>
           <div className='visited-flags-container'>
            {
                visitedFlags.map((flag, index) => <img key={index} src={flag}></img>)
            }
           </div>
            <ol>
                {
                 VisitedCountries.map(country => <li key={country.name.common}>{country.name.common}</li>)   
                }
            </ol>
        <div  className='countries'>
             {
                countries.map(country => <Country 
                    key={country.name.common}
                    handleVisitedCountries={handleVisitedCountries}
                    handleVisitedFlag ={handleVisitedFlag}
                    country={country}></Country>)
            }
        </div>
        </div>
    );      
};

export default Countries;