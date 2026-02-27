import React, { useState, useMemo } from 'react';

const Box = React.memo(({ style }) => {
  console.log('Box rendered');
  return <div style={style}>Styled Box</div>;
});

export default function Counter() {
  const [count, setCount] = useState(0);

  const boxStyle = useMemo(() => {
    return { background: 'red', padding: 20 };
  }, []);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <Box style={boxStyle} />
    </>
  );
}