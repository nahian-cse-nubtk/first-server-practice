import React from 'react';
import { NavLink } from 'react-router';

const Header = () => {
    return (
        <div>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/">Phones</NavLink>

        </div>
    );
};

export default Header;