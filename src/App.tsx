import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LocaleProvider } from '@/i18n/LocaleProvider'
import { Page } from '@/Page'

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route
          path="/"
          element={
            <LocaleProvider locale="pt">
              <Page />
            </LocaleProvider>
          }
        />
        <Route
          path="/en"
          element={
            <LocaleProvider locale="en">
              <Page />
            </LocaleProvider>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
