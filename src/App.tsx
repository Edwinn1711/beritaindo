import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import { BookmarksPage } from '@/pages/BookmarksPage'
import { CategoryPage } from '@/pages/CategoryPage'
import { CrashPage } from '@/pages/CrashPage'
import { HomePage } from '@/pages/HomePage'
import { NewsDetailPage } from '@/pages/NewsDetailPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { PrivacyPage, TermsPage } from '@/pages/PolicyPages'
import { SearchPage } from '@/pages/SearchPage'

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <CrashPage />,
    children: [
      {
        // Inside the layout, so the header still works when a page crashes.
        errorElement: <CrashPage />,
        children: [
          { path: '/', element: <HomePage /> },
          { path: '/category/:slug', element: <CategoryPage /> },
          { path: '/news/:id', element: <NewsDetailPage /> },
          { path: '/search', element: <SearchPage /> },
          { path: '/bookmarks', element: <BookmarksPage /> },
          { path: '/privacy', element: <PrivacyPage /> },
          { path: '/terms', element: <TermsPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}
