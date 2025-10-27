import React from 'react';
import { useLoaderData } from 'react-router';

const Phones = () => {
    const phones = useLoaderData();
    console.log(phones);
    return (
        <div>
            <h1>Phones{phones.length}</h1>

        </div>
    );
};

export default Phones;