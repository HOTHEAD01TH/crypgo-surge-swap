import React from 'react';
import { Link } from 'react-router-dom';

const Logo: React.FC = () => {
  return (
    <Link to="/" aria-label="Go to home" className="inline-flex">
      <img
        src="/images/logo/logo.svg"
        alt="logo"
        width={135}
        height={32}
        style={{ width: "auto", height: "auto" }}
      />
    </Link>
  );
};

export default Logo;
