import React, { useState } from 'react';
export function List({ items }) {
  return (
    <>
      {items.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
    </>
  );
}
