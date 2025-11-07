import React from 'react';
import { Toolbar } from 'primereact/toolbar';

const BarraSuperior = () => {
    return (
        <Toolbar start = {
            <h4 className='fs-1 text-primary m-0 fst-italic font-monospace'>SANSAMARK</h4>
        } />
    );
};

export default BarraSuperior;
