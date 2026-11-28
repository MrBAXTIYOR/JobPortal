import { Route, Routes } from 'react-router-dom';
import { Suspense } from 'react';
import routes from './routes';

const App: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        {routes.map(({ layout: Layout, routes }) => (
          <Route element={<Layout />} key={Layout.name}>
            {routes.map(({ path, element: Element }) => (
              <Route key={path} path={path} element={<Element />} />
            ))}
          </Route>
        ))}
      </Routes>
    </Suspense>
  );
};

export default App;
