import React from 'react';

const Logo: React.FC = () => {
  return (
    <a href="/">
      <img
        src="/images/logo/logo.svg"
        alt="logo"
        width={135}
        height={32}
        style={{ width: "auto", height: "auto" }}
      />
    </a>
  );
};

export default Logo;
