import { Route, Routes } from 'react-router'
import { NotFound } from './components/NotFound'
import { screens, type Screen } from './screens/registry'

export default function App({ routes = screens }: { routes?: Screen[] }) {
  return (
    <Routes>
      {routes.map(({ path, component: Component }) => (
        <Route key={path} path={path} element={<Component />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
