import { memo } from 'react'

const CountDisplay = ({ count }) => {
  console.log('rendering...', count)
  return <div>{count}</div>;
}

export default memo(CountDisplay);
