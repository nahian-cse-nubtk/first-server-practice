import React from 'react';
import { useLoaderData } from 'react-router';

const Phone = () => {
    const loadedData = useLoaderData();
    console.log(loadedData);
    return (
        <div>
            <h1>This is phone</h1>
            <h2>{loadedData.name}</h2>
            <img src={loadedData.image} alt="" />

        </div>
    );
};

export default Phone;