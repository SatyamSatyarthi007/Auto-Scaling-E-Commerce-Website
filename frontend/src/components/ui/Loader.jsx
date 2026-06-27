
import React from 'react';

export default function Loader({ size = 'md' }) {
  const sizeClass = size === 'sm' ? 'loader-sm' : size === 'lg' ? 'loader-lg' : '';
  return <div className={`loader ${sizeClass}`}></div>;
}
