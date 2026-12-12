import React, { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Masonry } from 'antd';
import 'antd/dist/reset.css';

function App() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current?.querySelector('.ant-masonry');
    console.log('root height:', root?.style.height);
    console.log('items:', [...(ref.current?.querySelectorAll('.ant-masonry-item') || [])].map((e) => ({ top: e.style.top, height: e.style.height })));
  }, []);
  return (
    <div ref={ref} style={{ width: 400 }}>
      <Masonry
        columns={1}
        items={[{ key: 'a', height: 200, data: null }, { key: 'b', height: 100, data: null }]}
        itemRender={() => <div className="content" />}
      />
    </div>
  );
}
createRoot(document.getElementById('root')).render(<App />);
